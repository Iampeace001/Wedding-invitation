import React, { useEffect, useRef, useState } from 'react';
import { SHEET_READY, SHEET_TEST, sendToSheet } from './sheet.js';
import { saveName, savedName } from './photos.js';
import './attendance-form.css';
import './guest-notes.css';

const VALUES = ['Coming', 'Not sure', 'Not coming']; // always stored in English so the Sheet stays consistent

const wording = {
  en: {
    eyebrow: 'WITH LOVE, FROM YOU', title: 'Acknowledge this',
    intro: 'Let us know if you will be joining our celebration.',
    name: 'Your name', placeholder: 'Enter your full name',
    attendance: 'Will you be joining us?',
    options: ['Coming', 'Not sure', 'Not coming'],
    notice: 'Form preview — submissions are not connected yet. Your response will not be sent or saved.',
    publicNote: 'Note: Any photos you upload or messages you share on our guest sections may be displayed publicly on this website.',
    submit: 'Submit response', cancel: 'Not now · Close', close: 'Close form',
    sending: 'Sending…', thanks: 'Thank you for sharing with us.', done: 'We have your response. We can’t wait to celebrate with you.', done2: 'We have your response. You will be in our prayers.', closeDone: 'Close',
    failed: 'We couldn’t send that. Please check your signal and try again.', slow: 'You have sent a few already. Please wait a little and try again.', test: 'Test mode: responses go to a separate test list.',
  },
  yo: {
    eyebrow: 'PẸ̀LÚ ÌFẸ́, LÁTỌ̀DỌ̀ YÍN', title: 'Jẹ́ kí a mọ̀',
    intro: 'Ẹ jẹ́ kí a mọ̀ bóyá ẹ óo wá sí àjọyọ̀ wa.',
    name: 'Orúkọ yín', placeholder: 'Tẹ orúkọ kíkún yín sí i',
    attendance: 'Ṣé ẹ máa wá?',
    options: ['Mo máa wá', 'N kò tíì dájú', 'N kò ní wá'],
    notice: 'Àwòṣe fọ́ọ̀mù ni — a kò tíì so ìfiránṣẹ́ pọ̀. A kò ní rán tàbí pa ìdáhùn yín mọ́.',
    publicNote: 'Àkíyèsí: Àwọn fọ́tò tí ẹ bá gbé sórí ẹ̀rọ tàbí ọ̀rọ̀ tí ẹ bá pín ní abala àlejò wa lè hàn ní gbangba lórí ojúewé wẹ́ẹ̀bù yìí.',
    submit: 'Fi ìdáhùn ránṣẹ́', cancel: 'Kì í ṣe báyìí · Tì í', close: 'Tì fọ́ọ̀mù náà',
    sending: 'À ń firánṣẹ́…', thanks: 'Ẹ ṣé tí ẹ bá wa pín in.', done: 'A ti gba ìdáhùn yín. A ń retí láti ṣe àjọyọ̀ pẹ̀lú yín.', done2: 'A ti gba ìdáhùn yín. Ẹ ó wà nínú àdúrà wa.', closeDone: 'Tì í',
    failed: 'A kò lè fi ránṣẹ́. Ẹ ṣàyẹ̀wò nẹ́tíwọ̀ọ̀kì yín kí ẹ sì tún gbìyànjú.', slow: 'Ẹ ti fi díẹ̀ ránṣẹ́ ná. Ẹ dúró díẹ̀ kí ẹ tó tún gbìyànjú.', test: 'Ìpò ìdánwò: ìdáhùn ń lọ sí àkójọ ìdánwò ọ̀tọ̀.',
  },
};

// Saves to the Google Sheet (Attendance tab). Without a Sheet URL it stays a disabled preview.
export default function AttendanceForm({ lang, fallbackFocusRef, onClose }) {
  const dialog = useRef(null);
  const nameInput = useRef(null);
  const t = wording[lang];
  // The parent re-renders every second (countdown), so keep onClose in a ref and run setup once;
  // re-running it would steal focus from the name field and close the phone keyboard.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const [name, setName] = useState(savedName);
  const [choice, setChoice] = useState('');
  const [trap, setTrap] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | sent | failed | slow

  async function submit(event) {
    event.preventDefault();
    const guest = name.trim().slice(0, 60);
    if (!SHEET_READY || !guest || !choice || state === 'sending') return;
    saveName(guest);
    setState('sending');
    try {
      await sendToSheet('attendance', { name: guest, attendance: choice, website: trap }, lang);
      setState('sent');
    } catch (error) {
      setState(error.message === 'slow-down' ? 'slow' : 'failed');
    }
  }

  useEffect(() => {
    const el = dialog.current;
    const active = document.activeElement;
    const restoreTarget = active && active !== document.body && active.id !== 'invitation-title'
      ? active : fallbackFocusRef?.current || active;
    const previousOverflow = document.body.style.overflow;
    el.showModal();
    if (window.matchMedia('(pointer: fine)').matches) {
      nameInput.current?.focus({ preventScroll: true });
    }
    document.body.style.overflow = 'hidden';
    const handleCancel = event => { event.preventDefault(); closeRef.current(); };
    const handleKey = event => { if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); } };
    el.addEventListener('cancel', handleCancel);
    window.addEventListener('keydown', handleKey);
    return () => {
      el.removeEventListener('cancel', handleCancel);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      restoreTarget?.focus({ preventScroll: true });
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function dismissBackdrop(event) {
    if (event.target !== dialog.current) return;
    const bounds = dialog.current.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
  }

  return <dialog ref={dialog} className="attendance-dialog"
    aria-labelledby="attendance-title" aria-describedby="attendance-intro"
    onCancel={event => { event.preventDefault(); onClose(); }} onClick={dismissBackdrop}>
    <button type="button" className="attendance-close" aria-label={t.close} onClick={onClose}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
    </button>
    <div className="attendance-heading">
      <span className="attendance-flower" aria-hidden="true">✧</span>
      <p className="attendance-eyebrow">{t.eyebrow}</p>
      <h2 id="attendance-title">{t.title}</h2>
      {state !== 'sent' && <p id="attendance-intro">{t.intro}</p>}
    </div>
    {state === 'sent' ? <div className="note-sent" role="status">
      <span className="note-sent-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
      <p className="note-sent-thanks">{t.thanks}</p>
      <p>{choice === 'Not coming' ? t.done2 : t.done}</p>
      <button type="button" className="attendance-submit" onClick={onClose}>{t.closeDone}</button>
    </div> : <form onSubmit={submit}>
      {SHEET_READY && SHEET_TEST && <p className="note-banner">{t.test}</p>}
      <label className="attendance-name" htmlFor="guest-name">{t.name}</label>
      <input ref={nameInput} id="guest-name" name="guestName" type="text" autoComplete="name"
        placeholder={t.placeholder} required maxLength={60} value={name} onChange={e => setName(e.target.value)}/>
      <fieldset>
        <legend>{t.attendance}</legend>
        <div className="attendance-options">
          {VALUES.map((value, index) =>
            <label className="attendance-option" key={value}>
              <input type="radio" name="attendance" value={value} required checked={choice === value} onChange={() => setChoice(value)}/>
              <span>{t.options[index]}</span>
            </label>)}
        </div>
      </fieldset>
      <label className="note-trap" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)}/></label>
      {!SHEET_READY && <p className="attendance-notice" id="attendance-notice">{t.notice}</p>}
      {(state === 'failed' || state === 'slow') && <p className="note-error" role="alert">{state === 'slow' ? t.slow : t.failed}</p>}
      <div className="attendance-actions">
        <button className="attendance-submit" type="submit" disabled={!SHEET_READY || !name.trim() || !choice || state === 'sending'}>{state === 'sending' ? t.sending : t.submit}</button>
        <button className="attendance-cancel" type="button" onClick={onClose}>{t.cancel}</button>
      </div>
      <p className="attendance-public-note"><span aria-hidden="true">✧</span> {t.publicNote}</p>
    </form>}
  </dialog>;
}
