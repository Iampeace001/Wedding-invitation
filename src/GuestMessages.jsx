import React, { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sampleGuestMessages } from './guest-messages.js';
import './guest-messages.css';
import GuestNoteForm from './GuestNoteForm.jsx';
import useLiveEntries from './useLiveEntries.js';

const wording = {
  en: { script: 'Words from the heart', title: 'What you say about us',
    intro: 'A little place for your kind words, shared stories, and wishes for our journey together.',
    sample: 'Sample message', guest: 'Our guest',
    preview: 'These are sample messages. Your words will appear here once submissions are connected.',
    empty: 'The first words in our guestbook are still to come.', more: 'Read more wishes', less: 'Show fewer wishes', write: 'Write your wishes' },
  yo: { script: 'Àwọn ọ̀rọ̀ láti inú ọkàn', title: 'Ohun tí ẹ sọ nípa wa',
    intro: 'Ibi kékeré kan fún àwọn ọ̀rọ̀ rere, ìtàn àti ìfẹ́-ọkàn yín fún ìrìnàjò wa pọ̀.',
    sample: 'Ìfiránṣẹ́ àpẹẹrẹ', guest: 'Àlejò wa',
    preview: 'Àwọn ìfiránṣẹ́ àpẹẹrẹ wọ̀nyí ni. Àwọn ọ̀rọ̀ yín yóò hàn níbí nígbà tí a bá so ìfiránṣẹ́ pọ̀.',
    empty: 'Àwọn ọ̀rọ̀ àkọ́kọ́ nínú ìwé àlejò wa kò tíì dé.', more: 'Ka ọ̀rọ̀ rere sí i', less: 'Dín ọ̀rọ̀ rere kù', write: 'Kọ ọ̀rọ̀ rere yín' },
};
const PHONE_PREVIEW = 4;
const localise = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.en || '';
const initialsFor = name => Array.from(name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('')).join('').toLocaleUpperCase();

export default function GuestMessages({ lang, messages: samples = sampleGuestMessages }) {
  const t = wording[lang];
  const section = useRef(null);
  const [live, addLive] = useLiveEntries('wish', section);
  const [writing, setWriting] = useState(false);
  const messages = [...live, ...samples];
  const [expanded, setExpanded] = useState(false);
  const collapsible = messages.length > PHONE_PREVIEW;
  // Newly shown bubbles need their scroll triggers re-measured.
  useEffect(() => { ScrollTrigger.refresh(); }, [expanded, live.length]);
  return <section ref={section} id="guest-messages" className="guest-messages-section section-pad" aria-labelledby="guest-messages-title">
    <div className="guest-messages-heading reveal">
      <p className="guest-messages-script">{t.script}</p>
      <h2 id="guest-messages-title">{t.title}</h2>
      <p className="guest-messages-intro">{t.intro}</p>
    </div>
    <button type="button" className="note-cta is-light" aria-haspopup="dialog" onClick={() => setWriting(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/></svg><span>{t.write}</span></button>
    {messages.length ? <ul id="guest-messages-list" className={`guest-messages-list${collapsible && !expanded ? ' is-collapsed' : ''}`}>
      {messages.map(entry => {
        const name = localise(entry.name, lang) || t.guest;
        return <li key={entry.id} className={`guest-message-slot${entry.isNew ? ' is-new' : ''}`}>
          <article className="guest-message-card">
            <blockquote>{localise(entry.message, lang)}</blockquote>
            <div className="guest-message-signature">
              <span className="guest-message-name">{name}</span>
              {entry.isSample && <span className="guest-message-sample">{t.sample}</span>}
            </div>
              <span className="guest-message-avatar" aria-hidden="true">
                {entry.avatar ? <img src={entry.avatar} alt="" loading="lazy" decoding="async"/> : initialsFor(name)}
              </span>
            <span className="guest-message-heart" aria-hidden="true">♥</span>
          </article>
        </li>;
      })}
    </ul> : <p className="guest-messages-empty">{t.empty}</p>}
    {collapsible && <button type="button" className="guest-messages-more" aria-expanded={expanded} aria-controls="guest-messages-list" onClick={() => setExpanded(v => !v)}>
      <span>{expanded ? t.less : t.more}</span><span className="guest-messages-more-icon" aria-hidden="true">⌄</span>
    </button>}
    {messages.some(entry => entry.isSample) && <p className="guest-messages-preview">{t.preview}</p>}
    {writing && <GuestNoteForm kind="wish" lang={lang} onSent={addLive} onClose={() => setWriting(false)}/>}
  </section>;
}
