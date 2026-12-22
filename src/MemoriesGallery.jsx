import React, { useEffect, useRef, useState } from 'react';
import { sampleMemories } from './memories.js';
import { fetchGuestPhotos } from './photos.js';
import PhotoShare from './PhotoShare.jsx';
import './memories-gallery.css';

const wording = {
  en: { eyebrow: 'THROUGH YOUR EYES', title: 'Memories, held close',
    intro: 'Little moments. Familiar faces. A day to remember together.',
    preview: 'A preview with sample photos. Guest memories will appear here once sharing is connected.',
    sample: 'Sample photo', view: 'View photo', close: 'Close photo',
    previous: 'Previous', next: 'Next', of: 'of', empty: 'Our memory wall is waiting for your moments.', more: 'Show more photos' },
  yo: { eyebrow: 'NÍPA OJÚ YÍN', title: 'Àwọn ìrántí tí a ṣọ́ mọ́ ọkàn',
    intro: 'Àwọn ìṣẹ̀lẹ̀ kékeré. Àwọn ojú tí a mọ̀. Ọjọ́ kan láti rántí pa pọ̀.',
    preview: 'Àwòṣe pẹ̀lú àwọn fọ́tò àpẹẹrẹ. Àwọn ìrántí àlejò yóò hàn níbí nígbà tí a bá so ìpínpín pọ̀.',
    sample: 'Fọ́tò àpẹẹrẹ', view: 'Wo fọ́tò', close: 'Tì fọ́tò náà',
    previous: 'Tẹ́lẹ̀', next: 'Tẹ̀lé', of: 'nínú', empty: 'Odi ìrántí wa ń dúró de àwọn ìṣẹ̀lẹ̀ yín.', more: 'Wo fọ́tò sí i' },
};
const textFor = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.en || '';

function PhotoViewer({ memories, index, setIndex, lang, onClose }) {
  const dialog = useRef(null);
  const swipeStart = useRef(null);
  const [direction, setDirection] = useState(0);
  const t = wording[lang];
  const memory = memories[index];
  const move = step => {
    if (memories.length < 2) return;
    setDirection(step >= 0 ? 1 : -1);
    setIndex(current => (current + step + memories.length) % memories.length);
  };

  useEffect(() => {
    const el = dialog.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    const handleCancel = event => { event.preventDefault(); onClose(); };
    const handleKey = event => { if (event.key === 'Escape') { event.preventDefault(); onClose(); } };
    el.addEventListener('cancel', handleCancel);
    window.addEventListener('keydown', handleKey);
    return () => {
      el.removeEventListener('cancel', handleCancel);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [onClose]);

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
    <figure key={memory.id} className={`memory-viewer-stage dir-${direction > 0 ? 'next' : direction < 0 ? 'prev' : 'open'}`}
      onTouchStart={e => { const touch = e.changedTouches?.[0]; if (touch) swipeStart.current = { x: touch.clientX, y: touch.clientY }; }}
      onTouchEnd={e => {
        const start = swipeStart.current; swipeStart.current = null;
        const touch = e.changedTouches?.[0];
        if (!start || !touch) return;
        const dx = touch.clientX - start.x, dy = touch.clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) move(dx < 0 ? 1 : -1);
      }}>
      <img src={memory.full || memory.src} alt={textFor(memory.alt, lang)}/>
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

const PAGE = 4;

export default function MemoriesGallery({ lang, samples = sampleMemories, uploadsOpen = false }) {
  const [selected, setSelected] = useState(null);
  const [guestPhotos, setGuestPhotos] = useState([]);
  const [activePage, setActivePage] = useState(0);
  const section = useRef(null);
  const rail = useRef(null);
  const t = wording[lang];
  const memories = [...guestPhotos, ...samples];
  const pages = [];
  for (let start = 0; start < memories.length; start += PAGE) pages.push(memories.slice(start, start + PAGE));

  // Guest photos are fetched only once the wall is near the screen, then refreshed each minute while uploads are open.
  useEffect(() => {
    let timer = null, cancelled = false, started = false;
    const load = () => fetchGuestPhotos().then(list => {
      if (cancelled) return;
      setGuestPhotos(current => {
        const known = new Set(current.map(photo => photo.id));
        const local = current.filter(photo => photo.local && !list.some(item => item.id === photo.id));
        return [...local, ...list.map(photo => known.has(photo.id) ? current.find(item => item.id === photo.id) : { ...photo, isNew: current.length > 0 })];
      });
    }).catch(() => {});
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true; observer.disconnect(); load();
      if (uploadsOpen) timer = setInterval(() => document.visibilityState === 'visible' && load(), 60000);
    }, { rootMargin: '900px 0px' });
    observer.observe(section.current);
    return () => { cancelled = true; observer.disconnect(); clearInterval(timer); };
  }, [uploadsOpen]);

  const addUploaded = memory => setGuestPhotos(current => [{ ...memory, isNew: true, local: true }, ...current.filter(photo => photo.id !== memory.id)]);
  const showNextPage = () => {
    const next = Math.min(activePage + 1, pages.length - 1);
    rail.current?.scrollTo({ left: next * rail.current.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return <section ref={section} id="memories" className="memories-section section-pad" aria-labelledby="memories-title">
    <div className="memories-heading reveal">
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 id="memories-title">{t.title}</h2>
      <p className="memories-intro">{t.intro}</p>
      <span className="memories-ornament" aria-hidden="true">✧</span>
    </div>
    <PhotoShare lang={lang} open={uploadsOpen} onUploaded={addUploaded}/>
    {memories.length ? <div ref={rail} className="memory-rail" role="region" aria-label={t.title} tabIndex={0} onScroll={event => {
      const page = Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth);
      setActivePage(current => current === page ? current : page);
    }}>
      {pages.map((page, pageIndex) => <ul className="memory-collage" aria-label={`${t.title} ${pageIndex + 1}`} key={`memory-page-${pageIndex}`}>
        {page.map((memory, index) => <li className={`memory-slot${memory.isNew ? ' is-new' : ''}`} key={memory.id}>
          <button type="button" className="memory-print" aria-haspopup="dialog"
            aria-label={`${t.view}: ${textFor(memory.caption, lang) || textFor(memory.alt, lang)}`}
            onClick={() => setSelected(pageIndex * PAGE + index)}>
            <span className="memory-image">
              <img src={memory.src} alt={textFor(memory.alt, lang)} loading="lazy" decoding="async"/>
              {memory.isSample && <span className="memory-sample">{t.sample}</span>}
              <span className="memory-enlarge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>
              </span>
            </span>
            {memory.caption && <span className="memory-caption">{textFor(memory.caption, lang)}</span>}
            {memory.contributor && <span className="memory-contributor">{memory.contributor}</span>}
          </button>
        </li>)}
      </ul>)}
    </div> : <p className="memories-empty">{t.empty}</p>}
    {!!memories.length && <button type="button" className="memories-more" onClick={showNextPage} disabled={pages.length <= 1 || activePage >= pages.length - 1}>{t.more}</button>}
    {memories.some(memory => memory.isSample) && <p className="memories-preview">{t.preview}</p>}
    {selected !== null && <PhotoViewer memories={memories} index={selected} setIndex={setSelected} lang={lang} onClose={() => setSelected(null)}/>}
  </section>;
}
