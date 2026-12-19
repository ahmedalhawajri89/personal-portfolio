'use client';
import { useEffect, useRef } from 'react';
import { loadMotion, motionWanted } from '../lib/motion';

/* How every section opens: one word set as large as the page allows, then
   the section's own heading and words beneath it. When the section has a
   picture (`art`), the picture rises over the word's lower half, and the
   part of the word it covers is redrawn in outline on top of it, so the word
   reads straight through the photo. The big word is decoration: the real
   heading is the h2 inside `children`. */
export default function BigHead({ word, rtl, art, children, className = '' }) {
  const root = useRef(null), w = useRef(null), over = useRef(null), pic = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // The outline copy shows only inside the picture's box.
    const clip = () => {
      if (!over.current || !pic.current || !w.current) return;
      const a = pic.current.getBoundingClientRect(), b = w.current.getBoundingClientRect();
      over.current.style.top = `${w.current.offsetTop}px`;
      over.current.style.clipPath = `inset(${Math.max(0, a.top - b.top)}px ${Math.max(0, b.right - a.right)}px 0 ${Math.max(0, a.left - b.left)}px)`;
    };
    clip();
    const ro = new ResizeObserver(clip);
    ro.observe(el);
    if (document.fonts) document.fonts.ready.then(clip);

    let ctx, dead = false;
    if (motionWanted()) {
      loadMotion().then(({ gsap }) => {
        if (dead) return;
        ctx = gsap.context(() => {
          // The word slides in from the reading side as the section arrives.
          gsap.from([w.current, over.current].filter(Boolean), {
            xPercent: rtl ? -22 : 22, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: 0.6, onUpdate: clip, onRefresh: clip },
          });
          if (pic.current) {
            gsap.from(pic.current, {
              clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.out', onUpdate: clip,
              scrollTrigger: { trigger: pic.current, start: 'top 85%' },
            });
          }
        }, el);
      });
    }
    return () => { dead = true; ro.disconnect(); ctx && ctx.revert(); };
  }, [rtl]);

  return (
    <div ref={root} className={`bh${art ? ' has-art' : ''} ${className}`}>
      <p ref={w} className="bh-word" aria-hidden="true">{word}</p>
      {art && <p ref={over} className="bh-word bh-over" aria-hidden="true">{word}</p>}
      <div className="bh-grid">
        <div className="bh-copy">{children}</div>
        {art && <div ref={pic} className="bh-art">{art}</div>}
      </div>
    </div>
  );
}
