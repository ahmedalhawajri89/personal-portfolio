'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { loadMotion, MOTION_OK, motionWanted } from '../lib/motion';

/* The product on a laptop. As it is reached the lid stands up from leaning
   back and the screen comes on; then the screen tours the product's working
   pages on its own -- each page scrolls through, top to bottom, and hands
   over to the next -- with the pages named underneath, a bar filling under
   the one on screen, and a button to pause. Any name can be pressed to go
   straight to that page.

   On a phone, or with reduced motion, the lid is open and still, and the
   names still switch the screen. A phone is shown a phone instead (`phone`):
   the product's own small-screen pages, which can be read at that size.

   Screen height over width: a 16:10 laptop, a 9:19.5 phone. */
const RATIO = { laptop: 0.625, phone: 19.5 / 9 };

// How far a page moves, in % of itself: down to its bottom, but never more
// than two screens -- past that a long page is mostly footer and white space.
const travel = (s, v) => {
  const r = s.h / s.w;
  return r > v ? -Math.min(1 - v / r, (2 * v) / r) * 100 : 0;
};

export default function Laptop({ screens, label, pauseL, playL, phone = false, className = '' }) {
  const root = useRef(null);
  const tl = useRef(null);
  const gs = useRef(null);
  const [on, setOn] = useState(0);
  const [moving, setMoving] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const n = screens.length;
  const vid = useId();
  const v = RATIO[phone ? 'phone' : 'laptop'];

  // The lid, scrubbed by the scroll; GSAP kept for the tour.
  useEffect(() => {
    if (!motionWanted()) return;
    let gone = false, mm;
    (async () => {
      const { gsap } = await loadMotion();
      if (gone || !root.current) return;
      gs.current = gsap;
      mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current;
        setMoving(true);
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 18%', scrub: 0.9 } })
          .fromTo(el.querySelector('.lt-lid'), { rotateX: 48, scale: 0.9 }, { rotateX: 0, scale: 1, ease: 'power2.out' }, 0)
          .fromTo(el.querySelector('.lt-view'), { filter: 'brightness(.15) saturate(.4)' }, { filter: 'brightness(1) saturate(1)', ease: 'power1.in' }, 0.25)
          .fromTo(el.querySelector('.lt-glow'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, ease: 'none' }, 0.2);
        const io = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio > 0.45), { threshold: [0, 0.45, 1] });
        io.observe(el.querySelector('.lt-device'));
        return () => { io.disconnect(); setMoving(false); };
      });
    })();
    return () => { gone = true; mm?.revert(); };
  }, []);

  // One page's turn: hold at the top, scroll it through, hold, hand over.
  useEffect(() => {
    const gsap = gs.current;
    const el = root.current;
    if (!moving || !gsap || !el) return;
    const imgs = el.querySelectorAll('.lt-view img');
    imgs.forEach((im, i) => i !== on && gsap.set(im, { yPercent: 0 }));
    const end = travel(screens[on], v);
    const run = Math.max(3.5, Math.abs(end) / 9);
    const t = gsap.timeline({ paused: true, onComplete: () => setOn((i) => (i + 1) % n) })
      .fromTo(imgs[on], { yPercent: 0 }, { yPercent: end, duration: run, ease: 'power1.inOut' }, 1.1)
      .to({}, { duration: 1.2 })
      .fromTo(el.querySelectorAll('.lt-prog')[on], { scaleX: 0 }, { scaleX: 1, duration: run + 2.3, ease: 'none' }, 0);
    tl.current = t;
    return () => { t.kill(); el.querySelectorAll('.lt-prog').forEach((p) => gsap.set(p, { scaleX: 0 })); };
  }, [on, moving, n, screens, v]);

  useEffect(() => { tl.current?.paused(!(playing && seen)); }, [playing, seen, on, moving]);

  const s = screens[on];
  return (
    <section className={`lt ${phone ? 'is-phone' : 'is-laptop'} ${className}`} ref={root} aria-label={label}>
      <div className="lt-glow" aria-hidden="true" />
      <div className="lt-device">
        <div className="lt-lid">
          <span className="lt-cam" aria-hidden="true" />
          <div className="lt-screen">
            {!phone && <div className="lt-bar" aria-hidden="true"><i /><i /><i /><span className="lat">{s.url}</span></div>}
            <div className="lt-view" id={vid}>
              {screens.map((x, i) => (
                <img
                  key={x.src}
                  className={i === on ? 'is-on' : ''}
                  src={x.md || x.src}
                  srcSet={x.md ? `${x.md} 960w, ${x.src} ${x.w}w` : undefined}
                  sizes={phone ? '300px' : '(min-width:1200px) 1100px, 92vw'}
                  alt={i === on ? x.alt : ''}
                  aria-hidden={i === on ? undefined : true}
                  width={x.w}
                  height={x.h}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>
        {!phone && <div className="lt-base" aria-hidden="true"><i /></div>}
      </div>

      <div className="lt-ctl">
        <ul className="lt-pages">
          {screens.map((x, i) => (
            <li key={x.src}>
              <button type="button" className={i === on ? 'is-on' : ''} aria-pressed={i === on} aria-controls={vid} onClick={() => setOn(i)}>
                {x.name}<span className="lt-prog" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        {moving && (
          <button type="button" className="lt-play" onClick={() => setPlaying((v) => !v)} aria-label={playing ? pauseL : playL} title={playing ? pauseL : playL}>
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
