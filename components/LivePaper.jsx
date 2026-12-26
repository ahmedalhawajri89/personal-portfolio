'use client';

import { useEffect } from 'react';
import { MOTION_OK, POINTER_OK } from '../lib/motion';

/* The dotted paper, alive. On a desktop the page's dots move to a canvas
   fixed behind everything, which does two quiet things:
   - the grid scrolls a little slower than the page, so the content seems to
     sit a hair above the paper;
   - dots near the mouse lean towards it, grow and darken, and settle back
     when it leaves.
   It draws only while something is changing. Phones, reduced motion and
   no-mouse screens keep the plain CSS dots. */
const GAP = 28, LAG = 0.14, REACH = 150, PULL = 0.2;

export default function LivePaper() {
  useEffect(() => {
    if (!matchMedia(MOTION_OK).matches) return;
    const pointer = matchMedia(POINTER_OK).matches;
    const html = document.documentElement;
    const cv = document.createElement('canvas');
    cv.className = 'live-paper';
    cv.setAttribute('aria-hidden', 'true');
    document.body.prepend(cv);
    html.classList.add('paper-live');
    const ctx = cv.getContext('2d');

    let w = 0, h = 0, dpr = 1, dots = '', ink = '';
    const colours = () => {
      const cs = getComputedStyle(html);
      dots = cs.getPropertyValue('--dots').trim() || 'rgba(22,22,26,.13)';
      ink = cs.getPropertyValue('--ink').trim() || '#16161A';
    };
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // the mouse, and where the drawing thinks it is (eased towards it)
    const m = { x: -9999, y: -9999, on: 0 }, e = { x: -9999, y: -9999, on: 0 };
    let raf = 0;

    const draw = () => {
      raf = 0;
      e.x += (m.x - e.x) * 0.18; e.y += (m.y - e.y) * 0.18; e.on += (m.on - e.on) * 0.12;
      ctx.clearRect(0, 0, w, h);
      // the page scrolls `scrollY`; the paper only `scrollY * (1 - LAG)`
      const shift = -((scrollY * (1 - LAG)) % GAP);
      ctx.fillStyle = dots;
      ctx.beginPath();
      const near = [];
      for (let y = shift; y < h + GAP; y += GAP) {
        for (let x = 0; x < w + GAP; x += GAP) {
          const dx = e.x - x, dy = e.y - y, d2 = dx * dx + dy * dy;
          if (e.on > 0.01 && d2 < REACH * REACH) { near.push([x, y, Math.sqrt(d2), dx, dy]); continue; }
          ctx.moveTo(x + 1.15, y); ctx.arc(x, y, 1.15, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      // the dots by the mouse: pulled in, larger, in ink
      for (const [x, y, d, dx, dy] of near) {
        const f = (1 - d / REACH) ** 2 * e.on;
        ctx.globalAlpha = 0.13 + f * 0.55;
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(x + dx * PULL * f, y + dy * PULL * f, 1.15 + f * 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      const moving = Math.abs(m.x - e.x) > 0.3 || Math.abs(m.y - e.y) > 0.3 || Math.abs(m.on - e.on) > 0.01;
      if (moving) raf = requestAnimationFrame(draw);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };

    const onMove = (ev) => {
      if (ev.pointerType !== 'mouse') return;
      if (m.on === 0) { e.x = ev.clientX; e.y = ev.clientY; }
      m.x = ev.clientX; m.y = ev.clientY; m.on = 1; ask();
    };
    const onLeave = () => { m.on = 0; ask(); };
    const onResize = () => { size(); ask(); };

    colours(); size(); ask();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', onResize);
    if (pointer) {
      addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
    }
    // the theme switch changes the ink and the dots
    const mo = new MutationObserver(() => { colours(); ask(); });
    mo.observe(html, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask);
      removeEventListener('resize', onResize);
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      mo.disconnect();
      html.classList.remove('paper-live');
      cv.remove();
    };
  }, []);
  return null;
}
