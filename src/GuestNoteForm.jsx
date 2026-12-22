import React, { useEffect, useRef, useState } from 'react';
import { SHEET_READY, SHEET_TEST, sendToSheet } from './sheet.js';
import { saveName, savedName } from './photos.js';
import './attendance-form.css';
import './guest-notes.css';

const MAX_MESSAGE = 600;
const wording = {
  en: {
    wish: { eyebrow: 'WORDS FROM THE HEART', title: 'Say something about us', intro: 'A wish, a memory or a few kind words. It appears on our wall straight away.',
      placeholder: 'Write your wishes for us…', submit: 'Send your wishes', done: 'Your words are now on our wall.' },
    prayer: { eyebrow: 'HELD IN YOUR DUAS', title: 'Leave a prayer for us', intro: 'Your dua for our marriage. It appears on our prayer wall straight away.',
      placeholder: 'Write your dua for us…', submit: 'Send your prayer', done: 'Your prayer is now on our wall. Ameen.' },
    name: 'Your name (optional)', namePlaceholder: 'e.g. Aunty Kemi', message: 'Your message', sending: 'Sending…',
    thanks: 'Thank you for sharing with us.', failed: 'We couldn’t send that. Please check your signal and try again.',
    slow: 'You have sent a few already. Please wait a little and try again.', preview: 'Preview: sending is not connected yet.',
    test: 'Test mode: posts go to a separate test list.', publicNote: 'Your name and message will be shown publicly on this page.',
    close: 'Close', cancel: 'Not now · Close', closeForm: 'Close form', left: n => `${n} characters left`,
  },
  yo: {
    wish: { eyebrow: 'ÀWỌN Ọ̀RỌ̀ LÁTI INÚ ỌKÀN', title: 'Sọ ohun kan nípa wa', intro: 'Ìfẹ́-ọkàn, ìrántí tàbí ọ̀rọ̀ rere díẹ̀. Yóò hàn lórí ògiri wa lẹ́sẹ̀kẹsẹ̀.',
      placeholder: 'Kọ ọ̀rọ̀ rere yín fún wa…', submit: 'Fi ọ̀rọ̀ rere ránṣẹ́', done: 'Ọ̀rọ̀ yín ti wà lórí ògiri wa.' },
    prayer: { eyebrow: 'NÍNÚ ÀDÚRÀ YÍN', title: 'Fi àdúrà sílẹ̀ fún wa', intro: 'Àdúrà yín fún ìgbéyàwó wa. Yóò hàn lórí ògiri àdúrà wa lẹ́sẹ̀kẹsẹ̀.',
      placeholder: 'Kọ àdúrà yín fún wa…', submit: 'Fi àdúrà ránṣẹ́', done: 'Àdúrà yín ti wà lórí ògiri wa. Àmín.' },
    name: 'Orúkọ yín (kò pọn dandan)', namePlaceholder: 'àpẹẹrẹ: Ìyá Kẹ́mi', message: 'Ọ̀rọ̀ yín', sending: 'À ń firánṣẹ́…',
    thanks: 'Ẹ ṣé tí ẹ bá wa pín in.', failed: 'A kò lè fi ránṣẹ́. Ẹ ṣàyẹ̀wò nẹ́tíwọ̀ọ̀kì yín kí ẹ sì tún gbìyànjú.',
    slow: 'Ẹ ti fi díẹ̀ ránṣẹ́ ná. Ẹ dúró díẹ̀ kí ẹ tó tún gbìyànjú.', preview: 'Àwòṣe: a kò tíì so ìfiránṣẹ́ pọ̀.',
    test: 'Ìpò ìdánwò: ìfiránṣẹ́ ń lọ sí àkójọ ìdánwò ọ̀tọ̀.', publicNote: 'Orúkọ àti ọ̀rọ̀ yín yóò hàn ní gbangba lórí ojúewé yìí.',
    close: 'Tì í', cancel: 'Kì í ṣe báyìí · Tì í', closeForm: 'Tì fọ́ọ̀mù náà', left: n => `Ó ku lẹ́tà ${n}`,
  },
};

// kind: 'wish' | 'prayer'. onSent receives the new entry so the wall can show it straight away.
export default function GuestNoteForm({ kind, lang, onSent, onClose }) {
  const dialog = useRef(null);
  const field = useRef(null);
  const t = wording[lang];
  const k = t[kind];
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const [name, setName] = useState(savedName);
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | sent | failed | slow

  useEffect(() => {
    const el = dialog.current;
    const restore = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    el.showModal();
    if (window.matchMedia('(pointer: fine)').matches) field.current?.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    const handleCancel = event => { event.preventDefault(); closeRef.current(); };
    el.addEventListener('cancel', handleCancel);
    return () => { el.removeEventListener('cancel', handleCancel); document.body.style.overflow = previousOverflow; restore?.focus?.({ preventScroll: true }); };
  }, []);

  async function submit(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text || !SHEET_READY || state === 'sending') return;
    const guest = name.trim().slice(0, 60);
    saveName(guest);
    setState('sending');
    try {
      const reply = await sendToSheet(kind, { name: guest, message: text, website: trap }, lang);
      onSent({ id: reply.id, name: guest, message: text, time: reply.time || new Date().toISOString() });
      setState('sent');
    } catch (error) {
      setState(error.message === 'slow-down' ? 'slow' : 'failed');
    }
  }

  function dismissBackdrop(event) {
    if (event.target !== dialog.current) return;
    const b = dialog.current.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) onClose();
  }

  return <dialog ref={dialog} className={`attendance-dialog note-dialog is-${kind}`} aria-labelledby="note-title" onClick={dismissBackdrop}>
    <button type="button" className="attendance-close" aria-label={t.closeForm} onClick={onClose}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
    </button>
    <div className="attendance-heading">
      <span className="attendance-flower" aria-hidden="true">✧</span>
      <p className="attendance-eyebrow">{k.eyebrow}</p>
      <h2 id="note-title">{k.title}</h2>
      {state !== 'sent' && <p>{k.intro}</p>}
    </div>
    {state === 'sent' ? <div className="note-sent" role="status">
      <span className="note-sent-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
      <p className="note-sent-thanks">{t.thanks}</p>
      <p>{k.done}</p>
      <button type="button" className="attendance-submit" onClick={onClose}>{t.close}</button>
    </div> : <form onSubmit={submit}>
      {!SHEET_READY ? <p className="note-banner">{t.preview}</p> : SHEET_TEST && <p className="note-banner">{t.test}</p>}
      <label className="attendance-name" htmlFor="note-name">{t.name}</label>
      <input id="note-name" type="text" autoComplete="name" maxLength={60} placeholder={t.namePlaceholder} value={name} onChange={e => setName(e.target.value)}/>
      <label className="attendance-name note-message-label" htmlFor="note-message">{t.message}</label>
      <textarea ref={field} id="note-message" required rows={5} maxLength={MAX_MESSAGE} placeholder={k.placeholder} value={message} onChange={e => setMessage(e.target.value)}/>
      <p className="note-count" aria-live="polite">{MAX_MESSAGE - message.length < 100 ? t.left(MAX_MESSAGE - message.length) : ''}</p>
      <label className="note-trap" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)}/></label>
      {(state === 'failed' || state === 'slow') && <p className="note-error" role="alert">{state === 'slow' ? t.slow : t.failed}</p>}
      <div className="attendance-actions">
        <button className="attendance-submit" type="submit" disabled={!SHEET_READY || !message.trim() || state === 'sending'}>{state === 'sending' ? t.sending : k.submit}</button>
        <button className="attendance-cancel" type="button" onClick={onClose}>{t.cancel}</button>
      </div>
      <p className="attendance-public-note"><span aria-hidden="true">✧</span> {t.publicNote}</p>
    </form>}
  </dialog>;
}
