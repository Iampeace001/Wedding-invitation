import React, { useRef, useState } from 'react';
import { samplePrayers } from './prayers.js';
import './prayer-wall.css';
import GuestNoteForm from './GuestNoteForm.jsx';
import useLiveEntries from './useLiveEntries.js';

const wording = {
  en: { eyebrow: 'HELD IN YOUR DUAS', title: 'Leave a prayer for us',
    intro: 'Your duas are a beautiful gift to carry into our life together.',
    prayer: 'A prayer for us', sample: 'Sample prayer', from: 'From', ameen: 'Ameen', swipe: 'Swipe to read more prayers', browse: 'Guest prayers — scroll horizontally on mobile',
    preview: 'Sample prayers for this preview. Guest prayers will appear here once submissions are connected.',
    empty: 'A little space, waiting for your duas.', write: 'Leave a prayer' },
  yo: { eyebrow: 'NÍNÚ ÀDÚRÀ YÍN', title: 'Fi àdúrà sílẹ̀ fún wa',
    intro: 'Àwọn àdúrà yín jẹ́ ẹ̀bùn ẹlẹ́wà tá a máa gbé wọ inú ìgbésí ayé wa pọ̀.',
    prayer: 'Àdúrà fún wa', sample: 'Àdúrà àpẹẹrẹ', from: 'Láti ọ̀dọ̀', ameen: 'Àmín', swipe: 'Fà sí apá kan láti ka àwọn àdúrà míì', browse: 'Àwọn àdúrà àlejò — yí lọ́ọ̀tún lórí fóònù',
    preview: 'Àwọn àdúrà àpẹẹrẹ fún àwòṣe yìí. Àwọn àdúrà àlejò yóò hàn níbí nígbà tí a bá so ìfiránṣẹ́ pọ̀.',
    empty: 'Ibi kékeré kan ń dúró de àwọn àdúrà yín.', write: 'Fi àdúrà sílẹ̀' },
};
const localise = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.en || '';

export default function PrayerWall({ lang, prayers: samples = samplePrayers }) {
  const t = wording[lang];
  const section = useRef(null);
  const [live, addLive] = useLiveEntries('prayer', section);
  const [writing, setWriting] = useState(false);
  const prayers = [...live, ...samples];
  return <section ref={section} id="prayers" className="prayer-section section-pad" aria-labelledby="prayer-title">
    <div className="prayer-heading reveal">
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 id="prayer-title">{t.title}</h2>
      <p>{t.intro}</p>
      <span className="prayer-heading-ornament" aria-hidden="true">✧</span>
    </div>
    <button type="button" className="note-cta is-dark" aria-haspopup="dialog" onClick={() => setWriting(true)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/></svg><span>{t.write}</span></button>
    {prayers.length ? <ul className="prayer-collage" tabIndex={0} aria-label={t.browse}>
      {prayers.map(prayer => <li key={prayer.id} className={`prayer-slot${prayer.isNew ? ' is-new' : ''}`}>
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
    {writing && <GuestNoteForm kind="prayer" lang={lang} onSent={addLive} onClose={() => setWriting(false)}/>}
  </section>;
}
