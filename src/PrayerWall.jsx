import React from 'react';
import { samplePrayers } from './prayers.js';
import './prayer-wall.css';

const wording = {
  en: { eyebrow: 'HELD IN YOUR DUAS', title: 'Leave a prayer for us',
    intro: 'Your duas are a beautiful gift to carry into our life together.',
    prayer: 'A prayer for us', sample: 'Sample prayer', from: 'From', ameen: 'Ameen', swipe: 'Swipe to read more prayers', browse: 'Guest prayers — scroll horizontally on mobile',
    preview: 'Sample prayers for this preview. Guest prayers will appear here once submissions are connected.',
    empty: 'A little space, waiting for your duas.' },
  yo: { eyebrow: 'NÍNÚ ÀDÚRÀ YÍN', title: 'Fi àdúrà sílẹ̀ fún wa',
    intro: 'Àwọn àdúrà yín jẹ́ ẹ̀bùn ẹlẹ́wà tá a máa gbé wọ inú ìgbésí ayé wa pọ̀.',
    prayer: 'Àdúrà fún wa', sample: 'Àdúrà àpẹẹrẹ', from: 'Láti ọ̀dọ̀', ameen: 'Àmín', swipe: 'Fà sí apá kan láti ka àwọn àdúrà míì', browse: 'Àwọn àdúrà àlejò — yí lọ́ọ̀tún lórí fóònù',
    preview: 'Àwọn àdúrà àpẹẹrẹ fún àwòṣe yìí. Àwọn àdúrà àlejò yóò hàn níbí nígbà tí a bá so ìfiránṣẹ́ pọ̀.',
    empty: 'Ibi kékeré kan ń dúró de àwọn àdúrà yín.' },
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
