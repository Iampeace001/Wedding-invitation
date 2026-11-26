import React from 'react';
import { samplePrayers } from './prayers.js';
import './prayer-wall.css';

const wording = {
  en: { eyebrow: 'HELD IN YOUR DUAS', title: 'Leave a prayer for us',
    intro: 'Your duas are a beautiful gift to carry into our life together.',
    prayer: 'A prayer for us', sample: 'Sample prayer', from: 'From', ameen: 'Ameen', swipe: 'Swipe to read more prayers', browse: 'Guest prayers — scroll horizontally on mobile',
    preview: 'Sample prayers for this preview. Guest prayers will appear here once submissions are connected.',
    empty: 'A little space, waiting for your duas.' },
  de: { eyebrow: 'IN EUREN DUAS GEBORGEN', title: 'Ein Gebet für uns',
    intro: 'Eure Duas sind ein kostbares Geschenk für unser gemeinsames Leben.',
    prayer: 'Ein Gebet für uns', sample: 'Beispielgebet', from: 'Von', ameen: 'Amin', swipe: 'Wischen, um weitere Gebete zu lesen', browse: 'Gebete — auf dem Handy seitlich scrollen',
    preview: 'Beispielgebete für diese Vorschau. Eure Gebete erscheinen hier, sobald die Übermittlung verbunden ist.',
    empty: 'Ein kleiner Platz, der auf eure Duas wartet.' },
};
const localise = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.en || '';

export default function PrayerWall({ lang, prayers = samplePrayers }) {
  const t = wording[lang];
  return <section id="prayers" className="prayer-section section-pad" aria-labelledby="prayer-title">
    <div className="prayer-heading reveal">
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 id="prayer-title">{t.title}</h2>
      <p>{t.intro}</p>
      <span className="prayer-heading-ornament" aria-hidden="true">✧</span>
    </div>
    {prayers.length ? <ul className="prayer-collage" tabIndex={0} aria-label={t.browse}>
      {prayers.map(prayer => <li key={prayer.id} className="prayer-slot reveal">
        <article className="prayer-note">
          <div className="prayer-note-body">
            <p className="prayer-note-kicker"><span aria-hidden="true">✧</span>{t.prayer}</p>
            {prayer.title && <h3>{localise(prayer.title, lang)}</h3>}
            <blockquote>{localise(prayer.message, lang)}</blockquote>
            <div className="prayer-note-tags">
              {prayer.theme && <span>{localise(prayer.theme, lang)}</span>}
              <span>{t.ameen}</span>
            </div>
          </div>
          <div className="prayer-note-footer">
            {prayer.isSample ? t.sample : prayer.name ? `${t.from} ${localise(prayer.name, lang)}` : t.prayer}
          </div>
        </article>
      </li>)}
    </ul> : <p className="prayer-empty">{t.empty}</p>}
    {prayers.length > 1 && <p className="prayer-swipe-hint">{t.swipe}<span aria-hidden="true"> · · ·</span></p>}
    {prayers.some(prayer => prayer.isSample) && <p className="prayer-preview">{t.preview}</p>}
  </section>;
}
