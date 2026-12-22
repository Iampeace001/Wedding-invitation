import React, { useRef, useState } from 'react';
import { IS_PRODUCTION, eventPhase } from './event.js';
import { MAX_FILE_BYTES, MAX_PER_GUEST, addShared, compressImage, saveName, savedName, sharedCount, uploadPhoto } from './photos.js';
import { invitation } from './invitation.js';
import { SHEET_READY, sendToSheet } from './sheet.js';
import './photo-share.css';

const titleKey = () => eventPhase() === 'after' ? 'titleAfter' : 'title';

const wording = {
  en: { title: 'Share your photos from today', titleAfter: 'Share your photos from the day', intro: 'Add the moments you captured. They appear on the wall below straight away.',
    name: 'Your name (optional)', namePlaceholder: 'e.g. Aunty Kemi', add: 'Add your photos', adding: 'Sharing',
    of: 'of', done: n => n === 1 ? 'Thank you! Your photo is on the wall.' : `Thank you! Your ${n} photos are on the wall.`,
    tooBig: name => `${name} is larger than ${invitation.photos.maxFileMB} MB, so it was skipped.`,
    cap: n => `You can share up to ${MAX_PER_GUEST} photos from this phone; ${n} more allowed.`, capReached: `You have shared ${MAX_PER_GUEST} photos from this phone. Thank you!`,
    failed: 'Some photos could not be sent. Please check your signal and try again.', notReady: 'Photo sharing is not switched on yet.',
    notice: 'Photos you share are shown publicly on this page. To remove one, contact the couple.',
    before: 'On the day, this is where you can share your photos. Come back on 9 January.', after: 'Photo sharing has closed. Thank you for every moment you shared.',
    test: 'Test mode: uploads are open for testing and go to a separate test album.' },
  yo: { title: 'Ẹ pín àwọn fọ́tò yín ti òní', titleAfter: 'Ẹ pín àwọn fọ́tò yín ti ọjọ́ náà', intro: 'Ẹ fi àwọn ìṣẹ̀lẹ̀ tí ẹ yà kún un. Wọn yóò hàn lórí ògiri ìsàlẹ̀ lẹ́sẹ̀kẹsẹ̀.',
    name: 'Orúkọ yín (kò pọn dandan)', namePlaceholder: 'àpẹẹrẹ: Ìyá Kẹ́mi', add: 'Ẹ fi fọ́tò kún un', adding: 'À ń pín',
    of: 'nínú', done: n => n === 1 ? 'Ẹ ṣé o! Fọ́tò yín ti wà lórí ògiri.' : `Ẹ ṣé o! Fọ́tò ${n} yín ti wà lórí ògiri.`,
    tooBig: name => `${name} tóbi ju ${invitation.photos.maxFileMB} MB lọ, a fò ó.`,
    cap: n => `Ẹ lè pín tó fọ́tò ${MAX_PER_GUEST} láti orí fóònù yìí; ó ku ${n}.`, capReached: `Ẹ ti pín fọ́tò ${MAX_PER_GUEST} láti orí fóònù yìí. Ẹ ṣé o!`,
    failed: 'A kò lè fi àwọn fọ́tò kan ránṣẹ́. Ẹ ṣàyẹ̀wò nẹ́tíwọ̀ọ̀kì yín kí ẹ sì tún gbìyànjú.', notReady: 'A kò tíì ṣí ìpín fọ́tò.',
    notice: 'Àwọn fọ́tò tí ẹ bá pín yóò hàn ní gbangba lórí ojúewé yìí. Láti yọ ọ̀kan kúrò, ẹ kàn sí tọkọtaya náà.',
    before: 'Ní ọjọ́ náà, ibí ni ẹ ó ti pín àwọn fọ́tò yín. Ẹ padà wá ní 9 Oṣù Kínní.', after: 'Ìpín fọ́tò ti parí. Ẹ ṣé fún gbogbo ìṣẹ̀lẹ̀ tí ẹ pín.',
    test: 'Ìpò ìdánwò: ìpín fọ́tò ṣí sílẹ̀ fún ìdánwò, ó sì ń lọ sí àwo ìdánwò ọ̀tọ̀.' },
};

export default function PhotoShare({ lang, open, onUploaded }) {
  const t = wording[lang];
  const input = useRef(null);
  const [name, setName] = useState(savedName);
  const [job, setJob] = useState(null); // { total, current, progress }
  const [message, setMessage] = useState(null); // { kind: 'ok'|'warn', text }
  const remaining = Math.max(0, MAX_PER_GUEST - sharedCount());

  if (!open) return <p id="share-photos" className="photo-share-closed reveal">{eventPhase() === 'after' ? t.after : t.before}</p>;

  async function share(files) {
    const notes = [];
    let picked = [...files].filter(file => file.type.startsWith('image/') || /\.(heic|heif)$/i.test(file.name));
    if (picked.length > remaining) { notes.push(t.cap(remaining)); picked = picked.slice(0, remaining); }
    if (!picked.length) { setMessage({ kind: 'warn', text: notes.join(' ') || t.capReached }); return; }
    const guest = name.trim().slice(0, 60);
    saveName(guest);
    setMessage(null);
    let sent = 0, failed = 0, notReady = false;
    for (let i = 0; i < picked.length; i++) {
      setJob({ total: picked.length, current: i + 1, progress: 0 });
      const blob = await compressImage(picked[i]);
      if (blob.size > MAX_FILE_BYTES) { notes.push(t.tooBig(picked[i].name)); continue; }
      try {
        const memory = await uploadPhoto(blob, { name: guest, onProgress: progress => setJob(job => job && { ...job, progress }) });
        sent++; addShared(1); onUploaded(memory);
        // Also list the photo in the Google Sheet (Photos tab); never blocks or fails the upload.
        if (SHEET_READY) sendToSheet('photo', { name: guest, url: memory.full, publicId: memory.id }, lang).catch(() => {});
      } catch (error) {
        failed++;
        if (/preset|unsigned/i.test(error.message)) { notReady = true; break; }
      }
    }
    setJob(null);
    if (notReady) notes.unshift(t.notReady);
    else if (failed) notes.unshift(t.failed);
    if (sent) notes.unshift(t.done(sent));
    setMessage({ kind: sent && !failed ? 'ok' : 'warn', text: notes.join(' ') });
  }

  return <div id="share-photos" className="photo-share reveal">
    {!IS_PRODUCTION && <p className="photo-share-test"><span aria-hidden="true">✧</span>{t.test}</p>}
    <h3>{t[titleKey()]}</h3>
    <p className="photo-share-intro">{t.intro}</p>
    <label className="photo-share-name"><span>{t.name}</span>
      <input type="text" value={name} maxLength={60} autoComplete="name" placeholder={t.namePlaceholder} onChange={e => setName(e.target.value)} disabled={!!job}/>
    </label>
    <input ref={input} id="photo-share-input" className="photo-share-file" type="file" accept="image/*" multiple
      onChange={e => { const files = e.target.files; if (files?.length) share(files); e.target.value = ''; }} disabled={!!job || !remaining}/>
    <label htmlFor="photo-share-input" className={`photo-share-button${job ? ' is-busy' : ''}${!remaining ? ' is-disabled' : ''}`} aria-disabled={!!job || !remaining}
      onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && !job && remaining) { e.preventDefault(); input.current.click(); } }} tabIndex={0} role="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>
      <span>{job ? `${t.adding} ${job.current} ${t.of} ${job.total}` : t.add}</span>
    </label>
    {job && <div className="photo-share-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(((job.current - 1 + job.progress) / job.total) * 100)}>
      <i style={{ transform: `scaleX(${(job.current - 1 + job.progress) / job.total})` }}/>
    </div>}
    <p className={`photo-share-message${message ? ` is-${message.kind}` : ''}`} role="status" aria-live="polite">{message?.text || (!remaining ? t.capReached : '')}</p>
    <p className="photo-share-notice">{t.notice}</p>
  </div>;
}
