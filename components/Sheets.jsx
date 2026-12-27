'use client';

import { useEffect, useRef, useState } from 'react';

/* The product used once, step by step, as a file of sheets. Each step is a
   sheet with a tab; as the page scrolls a sheet comes up and covers the one
   before, and its tab joins the row along the top, so the row is both the
   index and the progress. A tab takes you back to its sheet. While a sheet is
   on top, the page inside its window scrolls with the reader.

   The stacking is CSS (position: sticky). Script only marks the top sheet,
   moves the page in its window and answers the tabs. Under 1024px there are
   no tabs: the sheets are a row to swipe, each with the page as a phone
   shows it. */
export default function Sheets({ steps, open }) {
  const root = useRef(null);
  const [on, setOn] = useState(0);

  // Where sheet k starts to stick, in page pixels. The sheets share a height,
  // so this holds even while they are stuck.
  const place = () => {
    const el = root.current, li = el.children[0];
    const top = parseFloat(getComputedStyle(li).top) || 0;
    const gap = parseFloat(getComputedStyle(el).rowGap) || 0;
    return { start: el.getBoundingClientRect().top + scrollY - top, step: li.offsetHeight + gap, gap };
  };

  useEffect(() => {
    const wide = matchMedia('(min-width: 1024px) and (min-height: 600px)');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = root.current;
      if (!el || !wide.matches) return;
      const { start, step, gap } = place();
      const at = (scrollY - start) / step;
      setOn(Math.max(0, Math.min(steps.length - 1, Math.floor(at + 0.35))));
      if (still.matches) return;
      [...el.children].forEach((li, k) => {
        const p = Math.max(0, Math.min(1, (scrollY - start - k * step) / (gap || 1)));
        const img = li.querySelector('.sh-view img'), view = img.parentElement;
        const room = Math.max(0, Math.min(img.offsetHeight - view.offsetHeight, view.offsetHeight * 1.2));
        img.style.transform = `translate3d(0,${-room * p}px,0)`;
      });
    };
    const ask = () => { raf ||= requestAnimationFrame(read); };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    read();
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', ask); removeEventListener('resize', ask); };
  }, [steps.length]);

  const go = (k) => {
    const { start, step } = place();
    const y = start + k * step + 2;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <ol className="sh" ref={root} style={{ '--n': steps.length }}>
      {steps.map((x, k) => (
        <li key={x.h} className={k === on ? 'is-on' : ''} style={{ '--k': k }}>
          <button type="button" className="sh-tab" onClick={() => go(k)} aria-current={k === on ? 'step' : undefined}>
            <span className="lat">{k + 1}</span><span>{x.h}</span>
          </button>
          <div className="sh-b">
            <div className="sh-t">
              <span className="sh-n lat" aria-hidden="true">{k + 1}/{steps.length}</span>
              <h3>{x.h}</h3>
              <p>{x.b}</p>
              <a href={x.file} target="_blank" rel="noopener noreferrer">{open} <span aria-hidden="true">↗</span></a>
            </div>
            <div className="sh-win">
              <div className="sh-bar" aria-hidden="true"><i /><i /><i /><span className="lat">{x.path}</span></div>
              <div className="sh-view">
                <picture>
                  {x.phone && <source media="(max-width: 1023.98px)" srcSet={x.phone.src} width={x.phone.w} height={x.phone.h} />}
                  <img src={x.file} srcSet={x.md ? `${x.md} 960w, ${x.file} ${x.w}w` : undefined}
                       sizes="(min-width: 1024px) 60vw, 90vw" alt={x.alt} width={x.w} height={x.ih} loading="lazy" decoding="async" />
                </picture>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
