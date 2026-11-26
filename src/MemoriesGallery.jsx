import React, { useEffect, useRef, useState } from 'react';
import { sampleMemories } from './memories.js';
import './memories-gallery.css';

const wording = {
  en: { eyebrow: 'THROUGH YOUR EYES', title: 'Memories, held close',
    intro: 'Little moments. Familiar faces. A day to remember together.',
    preview: 'A preview with sample photos. Guest memories will appear here once sharing is connected.',
    sample: 'Sample photo', view: 'View photo', close: 'Close photo',
    previous: 'Previous', next: 'Next', of: 'of', empty: 'Our memory wall is waiting for your moments.' },
  de: { eyebrow: 'DURCH EURE AUGEN', title: 'Erinnerungen, die bleiben',
    intro: 'Kleine Momente. Vertraute Gesichter. Ein Tag, den wir gemeinsam in Erinnerung behalten.',
    preview: 'Eine Vorschau mit Beispielfotos. Geteilte Erinnerungen erscheinen hier, sobald die Funktion verbunden ist.',
    sample: 'Beispielfoto', view: 'Foto ansehen', close: 'Foto schließen',
    previous: 'Zurück', next: 'Weiter', of: 'von', empty: 'Unsere Fotowand wartet auf eure Erinnerungen.' },
};
const textFor = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.en || '';

function PhotoViewer({ memories, index, setIndex, lang, onClose }) {
  const dialog = useRef(null);
  const t = wording[lang];
  const memory = memories[index];
  const move = step => setIndex(current => (current + step + memories.length) % memories.length);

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

  return <dialog ref={dialog} className="memory-viewer" aria-labelledby="memory-photo-caption"
    onCancel={event => { event.preventDefault(); onClose(); }}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}
    onClick={event => {
      if (event.target !== dialog.current) return;
      const bounds = dialog.current.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
    }}>
    <button type="button" className="memory-viewer-close" aria-label={t.close} onClick={onClose}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
    </button>
    <figure>
      <img src={memory.src} alt={textFor(memory.alt, lang)}/>
      <figcaption id="memory-photo-caption">
        <span>{textFor(memory.caption, lang) || t.view}</span>
        {memory.contributor && <small>{memory.contributor}</small>}
        {memory.isSample && <small>{t.sample}</small>}
      </figcaption>
    </figure>
    <div className="memory-viewer-navigation">
      <button type="button" onClick={() => move(-1)} disabled={memories.length < 2}>{t.previous}</button>
      <span aria-live="polite" aria-atomic="true">{index + 1} {t.of} {memories.length}</span>
      <button type="button" onClick={() => move(1)} disabled={memories.length < 2}>{t.next}</button>
    </div>
  </dialog>;
}

export default function MemoriesGallery({ lang, memories = sampleMemories }) {
  const [selected, setSelected] = useState(null);
  const t = wording[lang];

  return <section id="memories" className="memories-section section-pad" aria-labelledby="memories-title">
    <div className="memories-heading reveal">
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 id="memories-title">{t.title}</h2>
      <p className="memories-intro">{t.intro}</p>
      <span className="memories-ornament" aria-hidden="true">✧</span>
    </div>
    {memories.length ? <ul className="memory-collage reveal">
      {memories.map((memory, index) => <li className="memory-slot" key={memory.id}>
        <button type="button" className="memory-print" aria-haspopup="dialog"
          aria-label={`${t.view}: ${textFor(memory.caption, lang) || textFor(memory.alt, lang)}`}
          onClick={() => setSelected(index)}>
          <span className="memory-image">
            <img src={memory.src} alt={textFor(memory.alt, lang)} loading="lazy" decoding="async"/>
            {memory.isSample && <span className="memory-sample">{t.sample}</span>}
            <span className="memory-enlarge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>
            </span>
          </span>
          <span className="memory-caption">{textFor(memory.caption, lang)}</span>
          {memory.contributor && <span className="memory-contributor">{memory.contributor}</span>}
        </button>
      </li>)}
    </ul> : <p className="memories-empty">{t.empty}</p>}
    {memories.some(memory => memory.isSample) && <p className="memories-preview">{t.preview}</p>}
    {selected !== null && <PhotoViewer memories={memories} index={selected} setIndex={setSelected} lang={lang} onClose={() => setSelected(null)}/>}
  </section>;
}
