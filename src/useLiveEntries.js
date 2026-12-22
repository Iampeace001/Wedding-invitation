import { useCallback, useEffect, useState } from 'react';
import { SHEET_READY, fetchFromSheet } from './sheet.js';

const POLL_MS = 45000;
const same = (a, b) => a.id === b.id || (a.name === b.name && a.message === b.message);

// Loads wishes/prayers once the wall is near the screen, then refreshes while it is on screen and the tab is visible.
export default function useLiveEntries(kind, sectionRef) {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    if (!SHEET_READY || !sectionRef.current) return;
    let cancelled = false, started = false, loaded = false, inView = false, timer = null;
    const load = () => fetchFromSheet(kind).then(list => {
      if (cancelled) return;
      const fresh = loaded; loaded = true;
      setEntries(current => {
        const local = current.filter(entry => entry.local && !list.some(item => same(item, entry)));
        return [...local, ...list.map(item => {
          const known = current.find(entry => same(entry, item));
          return known ? { ...item, isNew: known.isNew } : { ...item, isNew: fresh };
        })];
      });
    }).catch(() => {});
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      near.disconnect(); load(); started = true;
    }, { rootMargin: '900px 0px' });
    const view = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { rootMargin: '200px 0px' });
    const onVisible = () => { if (started && inView && document.visibilityState === 'visible') load(); };
    near.observe(sectionRef.current); view.observe(sectionRef.current);
    timer = setInterval(onVisible, POLL_MS);
    document.addEventListener('visibilitychange', onVisible);
    return () => { cancelled = true; near.disconnect(); view.disconnect(); clearInterval(timer); document.removeEventListener('visibilitychange', onVisible); };
  }, [kind, sectionRef]);

  const add = useCallback(entry => setEntries(current => [{ ...entry, isNew: true, local: true }, ...current]), []);
  return [entries, add];
}
