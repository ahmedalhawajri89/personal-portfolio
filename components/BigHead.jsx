'use client';
import { useEffect, useRef } from 'react';
import { loadMotion, motionWanted } from '../lib/motion';

/* How every section opens: one word set as large as the page allows, then
   the section's own heading and words beneath it. When the section has a
   picture (`art`), the picture rises over the word's lower half, and the
   part of the word it covers is redrawn in outline on top of it, so the word
   reads straight through the photo. The big word is decoration: the real
   heading is the h2 inside `children`. */
/* The stretch. In Arabic the word is drawn out the way a calligrapher does
   it, with a kashida: one joint in the word (near its middle, never inside
   lam-alef, never after a letter that does not join forward) opens into a
   run of tatweel that grows and shrinks. The run is clipped to a width, so
   it lengthens smoothly instead of a glyph at a time, and zero-width joiners
   keep the letters on both sides in their joined forms. In English the face
   has a width axis, so the word itself widens. */
const NOJOIN = new Set([...'اأإآٱدذرزوؤةء ']);
function joint(word) {
  const c = [...word];
  // in two words the stretch belongs to the last one
  const from = word.lastIndexOf(' ') + 1, len = c.length - from;
  let best = -1, score = Infinity;
  for (let j = from; j < c.length - 1; j++) {
    if (NOJOIN.has(c[j]) || c[j + 1] === ' ') continue;
    if (c[j] === 'ل' && 'اأإآ'.includes(c[j + 1])) continue;
    const d = Math.abs(j - from + 0.5 - len * 0.55);
    if (d < score) { score = d; best = j; }
  }
  return best;
}
function Word({ word, rtl }) {
  if (!rtl) return word;
  const c = [...word], j = joint(word);
  if (j < 0) return word;
  return (
    <>
      {c.slice(0, j + 1).join('')}{'\u200D'}<span className="bh-k"><span>{'ـ'.repeat(60)}</span></span>{'\u200D'}{c.slice(j + 1).join('')}
    </>
  );
}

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
      loadMotion().then(({ gsap, ScrollTrigger }) => {
        if (dead) return;
        ctx = gsap.context(() => {
          // The word slides in from the reading side as the section arrives.
          gsap.from([w.current, over.current].filter(Boolean), {
            xPercent: rtl ? -22 : 22, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: 0.6, onUpdate: clip, onRefresh: clip },
          });
          // The stretch follows the scroll in, then gives a little under a hover.
          const words = [w.current, over.current].filter(Boolean);
          const ks = words.map((x) => x.querySelector('.bh-k')).filter(Boolean);
          const room = () => {
            const fs = parseFloat(getComputedStyle(w.current).fontSize);
            if (!ks.length) return fs;
            // the hidden run would count in the text's box, so it steps out while measuring
            const k0 = w.current.querySelector('.bh-k'); k0.style.display = 'none';
            const rg = document.createRange(); rg.selectNodeContents(w.current);
            const free = el.clientWidth - rg.getBoundingClientRect().width;
            k0.style.display = '';
            return Math.max(fs * 0.25, Math.min(fs * 1.7, free * 0.92));
          };
          let full = room();
          const grow = ks.length
            ? gsap.fromTo(ks, { width: 0 }, { width: () => full, ease: 'power2.inOut', immediateRender: true,
                scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: 0.9, invalidateOnRefresh: true, onRefresh: () => { full = room(); } } })
            : gsap.fromTo(words, { fontStretch: '75%', letterSpacing: '-0.075em' }, { fontStretch: '100%', letterSpacing: '-0.055em', ease: 'power2.inOut',
                scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: 0.9 } });
          const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
          if (fine) {
            const enter = () => (ks.length
              ? gsap.to(ks, { width: () => full + parseFloat(getComputedStyle(w.current).fontSize) * 0.45, duration: 0.9, ease: 'elastic.out(1,0.4)', overwrite: 'auto' })
              : gsap.to(words, { letterSpacing: '-0.02em', duration: 0.9, ease: 'elastic.out(1,0.4)', overwrite: 'auto' }));
            const leave = () => (ks.length
              ? gsap.to(ks, { width: () => full * grow.scrollTrigger.progress, duration: 0.7, ease: 'expo.out', overwrite: 'auto' })
              : gsap.to(words, { letterSpacing: '-0.055em', duration: 0.7, ease: 'expo.out', overwrite: 'auto' }));
            w.current.addEventListener('pointerenter', enter);
            w.current.addEventListener('pointerleave', leave);
          }
          if (document.fonts) document.fonts.ready.then(() => { full = room(); gsap.delayedCall(0.05, () => ScrollTrigger.refresh()); });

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
      <p ref={w} className="bh-word" aria-hidden="true"><Word word={word} rtl={rtl} /></p>
      {art && <p ref={over} className="bh-word bh-over" aria-hidden="true"><Word word={word} rtl={rtl} /></p>}
      <div className="bh-grid">
        <div className="bh-copy">{children}</div>
        {art && <div ref={pic} className="bh-art">{art}</div>}
      </div>
    </div>
  );
}
