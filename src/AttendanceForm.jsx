import React, { useEffect, useRef } from 'react';
import './attendance-form.css';

const wording = {
  en: {
    eyebrow: 'WITH LOVE, FROM YOU', title: 'Acknowledge this',
    intro: 'Let us know if you will be joining our celebration.',
    name: 'Your name', placeholder: 'Enter your full name',
    attendance: 'Will you be joining us?',
    options: ['Coming', 'Not sure', 'Not coming'],
    notice: 'Form preview — submissions are not connected yet. Your response will not be sent or saved.',
    submit: 'Submit response', close: 'Close form',
  },
  de: {
    eyebrow: 'MIT LIEBE, VON IHNEN', title: 'Teilnahme bestätigen',
    intro: 'Teilen Sie uns mit, ob Sie mit uns feiern werden.',
    name: 'Ihr Name', placeholder: 'Vollständigen Namen eingeben',
    attendance: 'Werden Sie dabei sein?',
    options: ['Ich komme', 'Noch unsicher', 'Ich komme nicht'],
    notice: 'Formularvorschau — Antworten können noch nicht gesendet oder gespeichert werden.',
    submit: 'Antwort senden', close: 'Formular schließen',
  },
};

// Design only at the user's request. Add the real endpoint and success/error
// handling before enabling submission; never imply that a response was received.
export default function AttendanceForm({ lang, onClose }) {
  const dialog = useRef(null);
  const t = wording[lang];

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  function dismissBackdrop(event) {
    if (event.target !== dialog.current) return;
    const bounds = dialog.current.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
  }

  return <dialog ref={dialog} className="attendance-dialog"
    aria-labelledby="attendance-title" aria-describedby="attendance-intro attendance-notice"
    onCancel={event => { event.preventDefault(); onClose(); }} onClick={dismissBackdrop}>
    <button type="button" className="attendance-close" aria-label={t.close} onClick={onClose}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
    </button>
    <div className="attendance-heading">
      <span className="attendance-flower" aria-hidden="true">✧</span>
      <p className="attendance-eyebrow">{t.eyebrow}</p>
      <h2 id="attendance-title">{t.title}</h2>
      <p id="attendance-intro">{t.intro}</p>
    </div>
    <form onSubmit={event => event.preventDefault()}>
      <label className="attendance-name" htmlFor="guest-name">{t.name}</label>
      <input autoFocus id="guest-name" name="guestName" type="text" autoComplete="name"
        placeholder={t.placeholder} required maxLength={120}/>
      <fieldset>
        <legend>{t.attendance}</legend>
        <div className="attendance-options">
          {['coming', 'not-sure', 'not-coming'].map((value, index) =>
            <label className="attendance-option" key={value}>
              <input type="radio" name="attendance" value={value} required/>
              <span>{t.options[index]}</span>
            </label>)}
        </div>
      </fieldset>
      <p className="attendance-notice" id="attendance-notice">{t.notice}</p>
      <button className="attendance-submit" type="submit" disabled aria-describedby="attendance-notice">{t.submit}</button>
    </form>
  </dialog>;
}
