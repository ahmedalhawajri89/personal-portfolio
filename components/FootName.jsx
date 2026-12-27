'use client';

import { useEffect, useRef } from 'react';
import { loadMotion, whenIdle, motionWanted } from '../lib/motion';

/* The name as a drawn signature: heavy cut letters, made for this page, in
   both scripts. The bar of the H is the logo's tick; in Arabic the slanted
   ح and ج carry the slant of the Latin A.

   Each entry is one piece that moves on its own. Joined Arabic letters are
   one piece, because a gap opening inside a join breaks the word. `k` marks
   the orange parts, which land last. */
const A = 'M2 116 L36 22 Q40 12 51 12 H58 Q70 12 70 24 V116';
const sq = (x, y) => ({ k: 'sq', x, y });
const NAME = {
  en: [
    { box: '-6 0 492 100', w: 492, parts: [
      { d: [A] },
      { d: ['M104 -10 V116 M162 -10 V116'] },
      { x: 38, d: ['M158 116 V32 Q158 12 178 12 H188 Q208 12 208 32 V68 M208 32 Q208 12 228 12 H238 Q258 12 258 32 V116'] },
      { x: 38, d: ['M356 12 H312 Q292 12 292 32 V68 Q292 88 312 88 H356 M314 50 H356'] },
      { x: 38, d: ['M366 12 H398 Q434 12 434 48 V52 Q434 88 398 88 H378 V34'] },
      { k: 'tick', d: ['M118 50 L130 64 L150 34'] },
    ] },
    { box: '-6 0 816 100', w: 816, parts: [
      { d: [A] },
      { d: ['M104 -10 V68 Q104 88 124 88 H150'] },
      { d: ['M160 50 H186'] },
      { d: ['M208 -10 V116 M260 -10 V116 M220 50 H248'] },
      { x: 290, d: [A] },
      { x: 14, d: ['M380 -10 V68 Q380 88 400 88 H410 Q430 88 430 68 V32 M430 68 Q430 88 450 88 H460 Q480 88 480 68 V-10'] },
      { x: 524, d: [A] },
      { x: 28, d: ['M632 -10 V68 Q632 88 612 88 H588'] },
      { x: 28, d: ['M654 12 H706 Q728 12 728 33 Q728 54 706 54 H686 M699 54 L738 122 M666 34 V116'] },
      { x: 28, d: ['M768 34 V116'] },
      sq(784, 0),
    ] },
  ],
  ar: [
    { box: '676 -40 316 240', w: 316, parts: [
      { d: ['M968 20 V113'] },
      { d: ['M836 46 H880 L912 100 H684', 'M826 100 V80 Q826 60 806 60 H798 Q778 60 778 80 V100', 'M712 34 L750 100'] },
      { thin: true, d: ['M986 -30 H968 Q956 -30 956 -20 V-9 H990'] },
    ] },
    { box: '-14 -40 660 240', w: 660, parts: [
      { d: ['M632 -4 V113'] },
      { d: ['M590 -4 V80 Q590 100 570 100 H414', 'M482 46 H526 L564 100', 'M446 100 H414 Q394 100 394 80 V76 Q394 56 414 56 H426 Q446 56 446 76 V122 Q446 144 424 144 H376'] },
      { d: ['M352 -4 V113'] },
      { d: ['M230 46 H268 L298 100 H190', 'M190 70 V122 Q190 144 168 144 H144'] },
      { x: -22, d: ['M136 46 H104 Q82 46 82 66 Q82 86 104 86 H114 Q136 86 136 106 V122 Q136 144 114 144 H44 Q22 144 22 122 V92'] },
      sq(246, 126), sq(62, 170), sq(24, 170),
    ] },
  ],
};

export default function FootName({ lang, label }) {
  const root = useRef(null);

  /* The pieces drop into place one after another the first time the name is
     seen, the orange ones last. After that a mouse lifts the pieces near it.
     Still on phones and for reduced motion. */
  useEffect(() => {
    let mm, gone = false;
    if (!motionWanted()) return undefined;
    const cancel = whenIdle(async () => {
      const { gsap } = await loadMotion();
      if (gone || !root.current) return;
      const el = root.current;
      const all = [...el.querySelectorAll('.fn-p')];
      const ink = all.filter((p) => !p.classList.contains('is-k'));
      const squares = all.filter((p) => p.classList.contains('is-sq'));
      const tick = el.querySelector('.is-tick path');
      mm = gsap.matchMedia();
      mm.add({ motion: '(prefers-reduced-motion: no-preference)', pointer: '(hover: hover) and (pointer: fine)' }, (ctx) => {
        if (!ctx.conditions.motion) return undefined;
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onComplete: () => el.classList.add('is-in') });
        tl.from(ink, { y: (i) => (i % 2 ? -260 : 260), duration: 0.8, ease: 'power4.out', stagger: 0.06 });
        if (squares.length) tl.from(squares, { scale: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2.4)', stagger: 0.1 }, '-=0.25');
        if (tick) tl.fromTo(tick, { strokeDasharray: '1 2', strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, '-=0.1');

        if (!ctx.conditions.pointer) return undefined;
        const lifts = all.map((p) => gsap.quickTo(p.firstChild, 'y', { duration: 0.45, ease: 'power3' }));
        const move = (e) => {
          const reach = el.getBoundingClientRect().width * 0.12;
          all.forEach((p, k) => {
            const r = p.getBoundingClientRect();
            const near = Math.max(0, 1 - Math.max(0, r.left - e.clientX, e.clientX - r.right) / reach);
            lifts[k](-14 * near);
          });
        };
        const rest = () => lifts.forEach((q) => q(0));
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', rest);
        return () => { el.classList.remove('is-in'); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', rest); };
      });
    });
    return () => { gone = true; cancel(); mm?.revert(); };
  }, [lang]);

  return (
    <div className="fn" ref={root} role="img" aria-label={label}>
      {/* the Latin letters are cut level top and bottom; each carries its own cut,
          so a lifted letter stays whole */}
      <svg width="0" height="0" className="fn-defs" aria-hidden="true"><clipPath id="fn-cut"><rect x="-20" y="0" width="860" height="100" /></clipPath></svg>
      {NAME[lang].map((word) => (
        <svg key={word.box} viewBox={word.box} style={{ flexGrow: word.w }} aria-hidden="true">
          {word.parts.map((p, k) => (
            <g key={k} className={`fn-p${p.k ? ` is-k is-${p.k}` : ''}${p.thin ? ' is-thin' : ''}`}>
              <g>
                {p.k === 'sq'
                  ? <rect x={p.x} y={p.y} width="24" height="24" />
                  : <g transform={p.x ? `translate(${p.x} 0)` : undefined} clipPath={lang === 'en' ? 'url(#fn-cut)' : undefined}>{p.d.map((d) => <path key={d} d={d} pathLength={p.k === 'tick' ? 1 : undefined} />)}</g>}
              </g>
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}
