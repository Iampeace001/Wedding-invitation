import React from 'react';
import { sampleGuestMessages } from './guest-messages.js';
import './guest-messages.css';

const wording = {
  en: { script: 'Words from the heart', title: 'What you say about us',
    intro: 'A little place for your kind words, shared stories, and wishes for our journey together.',
    sample: 'Sample message', guest: 'Our guest',
    preview: 'These are sample messages. Your words will appear here once submissions are connected.',
    empty: 'The first words in our guestbook are still to come.' },
  de: { script: 'Worte von Herzen', title: 'Was ihr über uns sagt',
    intro: 'Ein kleiner Ort für eure lieben Worte, gemeinsamen Geschichten und Wünsche für unseren Weg zu zweit.',
    sample: 'Beispielnachricht', guest: 'Unser Gast',
    preview: 'Dies sind Beispielnachrichten. Eure Worte erscheinen hier, sobald die Übermittlung verbunden ist.',
    empty: 'Die ersten Worte in unserem Gästebuch warten noch auf euch.' },
};
const localise = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.en || '';
const initialsFor = name => Array.from(name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('')).join('').toLocaleUpperCase();

export default function GuestMessages({ lang, messages = sampleGuestMessages }) {
  const t = wording[lang];
  return <section id="guest-messages" className="guest-messages-section section-pad" aria-labelledby="guest-messages-title">
    <div className="guest-messages-heading reveal">
      <p className="guest-messages-script">{t.script}</p>
      <h2 id="guest-messages-title">{t.title}</h2>
      <p className="guest-messages-intro">{t.intro}</p>
    </div>
    {messages.length ? <ul className="guest-messages-list">
      {messages.map(entry => {
        const name = localise(entry.name, lang) || t.guest;
        return <li key={entry.id} className="guest-message-slot reveal">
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
    {messages.some(entry => entry.isSample) && <p className="guest-messages-preview">{t.preview}</p>}
  </section>;
}
