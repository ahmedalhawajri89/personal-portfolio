'use client';

import { useEffect, useRef } from 'react';
import { loadMotion, MOTION_OK, POINTER_OK, motionWanted } from '../lib/motion';
import Icon from './Icons';

/* The opening, person first. On one side who he is: his name in the
   typewriter face with his portrait beside it, the headline -- what he is
   and where from, the place under a marker stroke -- a line on what he
   builds, and two doors. On the other his work as it is: a real dashboard
   in a browser window, a real admin on a phone, and the facts that hold
   them up floating around them.

   On a desktop the pieces assemble, then float each on its own rhythm,
   move by their depth under a mouse and come apart as the page scrolls.
   On a phone, or for reduced motion, it is the same picture, still. */

export default function Hero({ rtl, who, line1, pre, mark, lede, cta1, cta2, scroll, screen, phone, chips = [], children }) {
  const root = useRef(null);

  useEffect(() => {
    if (!motionWanted()) return;
    let gone = false, mm;
    const html = document.documentElement;
    const covered = () => html.classList.contains('intro') || html.classList.contains('curtain-in');

    (async () => {
      const { gsap } = await loadMotion();
      if (gone || !root.current) return;
      mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, pointer: POINTER_OK }, (ctx) => {
        const { motion, pointer } = ctx.conditions;
        if (!motion) return;
        const el = root.current;
        const q = (s) => el.querySelectorAll(s);
        const fl = [...q('[data-depth]')];
        const path = el.querySelector('.hr-mk path');
        const len = path.getTotalLength();
        const dir = rtl ? -1 : 1;

        const enter = () => gsap.timeline({ defaults: { ease: 'expo.out' } })
          .from(q('.hr-line > span'), { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.15)
          .from(el.querySelector('.hr-who'), { y: 16, opacity: 0, duration: 0.9 }, 0.1)
          .from(el.querySelector('.hr-face'), { scale: 0, rotate: -30 * dir, duration: 1, ease: 'back.out(1.8)' }, 0.35)
          .from(el.querySelector('.hr-dash'), { scaleX: 0, duration: 0.8 }, 0.5)
          .fromTo(path, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.9)
          .from(q('.hr-reveal'), { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.7)
          .from(el.querySelector('.hr-blob'), { scale: 0.6, opacity: 0, duration: 1.4 }, 0.2)
          .from(el.querySelector('.hr-screen'), { y: 80, rotate: -10 * dir, opacity: 0, duration: 1.3 }, 0.35)
          .from(el.querySelector('.hr-phone'), { y: 120, rotate: 16 * dir, opacity: 0, duration: 1.3 }, 0.5)
          .from(q('.hr-chip, .hr-dot'), { scale: 0, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'back.out(1.8)' }, 0.8)
          .add(() => fl.forEach((f, i) => gsap.to(f, { y: `+=${8 + (i % 3) * 5}`, duration: 2.4 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 })));

        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        if (covered()) {
          gsap.set(q('.hr-reveal, .hr-line > span, .hr-art > *'), { opacity: 0 });
          const mo = new MutationObserver(() => {
            if (covered()) return;
            mo.disconnect();
            gsap.set(q('.hr-reveal, .hr-line > span, .hr-art > *'), { clearProps: 'opacity' });
            enter();
          });
          mo.observe(html, { attributes: true, attributeFilter: ['class'] });
          ctx.add(() => () => mo.disconnect());
        } else {
          enter();
        }
        gsap.to(el.querySelector('.hr-blob'), { borderRadius: '58% 42% 55% 45% / 42% 58% 42% 58%', duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut' });

        // Scrolling on, the picture comes apart and the words lift away.
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.8 } })
          .to(el.querySelector('.hr-screen'), { yPercent: -20, rotate: -8 * dir, ease: 'none' }, 0)
          .to(el.querySelector('.hr-phone'), { yPercent: -45, rotate: 14 * dir, ease: 'none' }, 0)
          .to(q('.hr-chip'), { yPercent: -160, ease: 'none', stagger: 0.05 }, 0)
          .to(el.querySelector('.hr-copy'), { yPercent: -16, opacity: 0, ease: 'none' }, 0);

        // A mouse moves each layer by its depth.
        let off = () => {};
        if (pointer) {
          const movers = fl.map((f) => ({ d: +f.dataset.depth, x: gsap.quickTo(f, 'x', { duration: 1, ease: 'power3' }) }));
          const move = (e) => { const dx = e.clientX / innerWidth - 0.5; movers.forEach((m) => m.x(dx * -m.d * 1.6)); };
          window.addEventListener('pointermove', move, { passive: true });
          off = () => window.removeEventListener('pointermove', move);
        }
        return () => off();
      });
    })();
    return () => { gone = true; mm?.revert(); };
  }, [rtl]);

  return (
    <div className="hr" ref={root}>
      <div className="hr-copy">
        <p className="hr-who hr-mono">
          <span>{who}</span><span className="hr-dash" aria-hidden="true" />
          <span className="hr-face" aria-hidden="true"><img src="/ahmed.webp" alt="" width="400" height="400" decoding="async" /></span>
        </p>
        <h1 className="hr-h" aria-label={`${line1} ${pre}${mark}`}>
          <span className="hr-line" aria-hidden="true"><span>{line1}</span></span>
          <span className="hr-line" aria-hidden="true"><span>{pre}<span className="hr-mk">{mark}<svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20 C 70 8, 150 26, 296 12" /></svg></span></span></span>
        </h1>
        <p className="hr-lede hr-mono hr-reveal">{lede}</p>
        <div className="hr-ctas hr-reveal">
          <a href="#work" className="btn btn-primary" data-magnetic>{cta1} <Icon name={rtl ? 'arrowLeft' : 'arrowRight'} size={16} /></a>
          <a href="#contact" className="btn btn-ghost">{cta2}</a>
          {children}
        </div>
      </div>

      <div className="hr-art" aria-hidden="true">
        <div className="hr-blob" data-depth="6" />
        {screen && (
          <div className="hr-fl hr-screen" data-depth="14">
            <div className="hr-bar"><i /><i /><i /><u className="lat">{screen.url}</u></div>
            <img src={screen.src} alt="" width="960" height="600" decoding="async" fetchPriority="high" />
          </div>
        )}
        {phone && <div className="hr-fl hr-phone" data-depth="26"><img src={phone.src} alt="" width="480" height="1040" decoding="async" /></div>}
        {chips.map((c, i) => (
          <div key={c.k} className={`hr-fl hr-chip hr-chip-${c.k}`} data-depth={[34, 30, 22][i] || 24}>
            <span className="hr-ic">{c.ic}</span><span><b>{c.b}</b> {c.t}</span>
          </div>
        ))}
        <span className="hr-fl hr-dot hr-d1" data-depth="40" /><span className="hr-fl hr-dot hr-d2" data-depth="18" /><span className="hr-fl hr-dot hr-d3" data-depth="28" />
      </div>

      <a href="#why" className="hr-scroll hr-mono" aria-hidden="true" tabIndex={-1}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4v16M5 13l7 7 7-7" /></svg>{scroll}
      </a>
    </div>
  );
}
