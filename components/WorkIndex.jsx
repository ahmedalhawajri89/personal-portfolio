'use client';

import { useEffect } from 'react';
import { loadMotion, MOTION_OK, POINTER_OK, motionWanted } from '../lib/motion';

/* The work index, on a computer. One framed screen follows the mouse over
   the list: the page of the product that the row under the mouse is about,
   in a window carrying the demo's address and a solid shadow in the
   project's colour. Moving to another row wipes the next screen in from
   below; the frame leans with the mouse's speed and settles when it stops.
   Scrolling with the mouse still picks the row now under it, and keyboard
   focus shows the same screen beside the focused row.

   It renders nothing: it reads #work's rows (their data-img, data-host,
   data-page) and builds the one frame it needs. Rows rise into place once
   as the list is reached. Phones and reduced motion keep each row's own
   picture in place and none of this runs. */
export default function WorkIndex({ rtl, view }) {
  useEffect(() => {
    if (!motionWanted()) return;
    let gone = false, mm;
    (async () => {
      const { gsap, ScrollTrigger } = await loadMotion();
      const sec = document.getElementById('work');
      const list = sec?.querySelector('.wx-list');
      if (gone || !list) return;
      const rows = [...list.querySelectorAll('.wx')];
      mm = gsap.matchMedia();

      // The rows rise once, each rule drawn from the reading side.
      mm.add(MOTION_OK, () => {
        sec.classList.add('wx-anim');
        const st = ScrollTrigger.batch(rows, {
          start: 'top 88%', once: true,
          onEnter: (els) => els.forEach((el, k) => setTimeout(() => el.classList.add('is-in'), k * 90)),
        });
        return () => { st.forEach((s) => s.kill()); sec.classList.remove('wx-anim'); rows.forEach((r) => r.classList.remove('is-in')); };
      });

      mm.add(POINTER_OK, () => {
        sec.classList.add('wx-live');
        const prev = document.createElement('div');
        prev.className = 'wx-prev';
        prev.setAttribute('aria-hidden', 'true');
        prev.innerHTML = `<div class="wx-pf"><div class="wx-bar"><i></i><i></i><i></i><span class="lat"></span></div><div class="wx-pv">${
          rows.map((r) => `<img src="${r.dataset.img}" alt="" decoding="async">`).join('')
        }</div></div><p class="wx-pc"><span class="wx-pp"></span><b>${view}</b></p>`;
        document.body.appendChild(prev);
        const hostEl = prev.querySelector('.wx-bar span');
        const pageEl = prev.querySelector('.wx-pp');
        const imgs = [...prev.querySelectorAll('.wx-pv img')];
        gsap.set(imgs, { clipPath: 'inset(100% 0 0 0)' });

        const W = () => prev.offsetWidth, H = () => prev.offsetHeight;
        const xTo = gsap.quickTo(prev, 'x', { duration: 0.55, ease: 'power3' });
        const yTo = gsap.quickTo(prev, 'y', { duration: 0.55, ease: 'power3' });
        const rTo = gsap.quickTo(prev, 'rotation', { duration: 0.8, ease: 'power3' });
        let cur = -1, shown = false, mx = 0, my = 0, lastX = 0, settle;

        // Never over the row being read: above it when the row is low on the
        // screen, below it when high, over the rows that have stepped back.
        // Across, it follows the mouse and stays on screen.
        const place = (x, row, now) => {
          const w = W(), h = H(), gap = 14, r = row.getBoundingClientRect();
          const px = Math.min(Math.max(x - w * 0.4, 16), innerWidth - w - 16);
          const low = r.top + r.height / 2 > innerHeight / 2;
          let py = low ? r.top - h - gap : r.bottom + gap;
          py = Math.min(Math.max(py, 72), innerHeight - h - 12);
          if (now) gsap.set(prev, { x: px, y: py }); else { xTo(px); yTo(py); }
        };

        const show = (i) => {
          if (i === cur) return;
          const r = rows[i];
          prev.style.setProperty('--c', getComputedStyle(r).getPropertyValue('--c'));
          hostEl.textContent = r.dataset.host || '';
          pageEl.textContent = r.dataset.page || '';
          const down = cur > i;
          imgs.forEach((im, k) => {
            if (k === i) { gsap.killTweensOf(im); gsap.set(im, { zIndex: 2 }); gsap.fromTo(im, { clipPath: down ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)', scale: 1.08 }, { clipPath: 'inset(0% 0 0% 0)', scale: 1, duration: 0.55, ease: 'power3.out' }); }
            else if (k === cur) { gsap.set(im, { zIndex: 1 }); gsap.to(im, { scale: 0.96, duration: 0.55, ease: 'power3.out', onComplete: () => gsap.set(im, { clipPath: 'inset(100% 0 0 0)', scale: 1 }) }); }
            else { gsap.set(im, { zIndex: 0 }); }
          });
          rows.forEach((x, k) => x.classList.toggle('is-on', k === i));
          list.classList.add('is-hot');
          cur = i;
        };
        const open = () => { if (shown) return; shown = true; gsap.to(prev, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', overwrite: 'auto' }); };
        const close = () => {
          if (!shown) return; shown = false;
          gsap.to(prev, { autoAlpha: 0, scale: 0.6, duration: 0.25, ease: 'power2.in', overwrite: 'auto' });
          rows.forEach((x) => x.classList.remove('is-on')); list.classList.remove('is-hot');
          imgs.forEach((im) => gsap.set(im, { clipPath: 'inset(100% 0 0 0)' })); cur = -1;
        };
        gsap.set(prev, { autoAlpha: 0, scale: 0.6 });

        const rowAt = (x, y) => document.elementFromPoint(x, y)?.closest?.('.wx');
        const move = (e) => {
          mx = e.clientX; my = e.clientY;
          const r = rowAt(mx, my);
          if (!r || !list.contains(r)) { close(); return; }
          const first = !shown;
          show(rows.indexOf(r)); place(mx, r, first); open();
          // Lean with the mouse's speed, then stand up again.
          rTo(Math.max(-7, Math.min(7, (mx - lastX) * 0.35))); lastX = mx;
          clearTimeout(settle); settle = setTimeout(() => rTo(0), 120);
        };
        const scroll = () => { if (!shown && !list.matches(':hover')) return; const r = rowAt(mx, my); if (r && list.contains(r)) { show(rows.indexOf(r)); place(mx, r); open(); } else close(); };
        const focus = (e) => {
          const r = e.target.closest('.wx'); if (!r) return;
          const n = r.querySelector('.wx-t').getBoundingClientRect();
          const first = !shown; show(rows.indexOf(r));
          place(n.left + n.width / 2, r, first); open();
        };
        const blur = (e) => { if (!list.contains(e.relatedTarget)) close(); };

        list.addEventListener('pointermove', move);
        list.addEventListener('pointerleave', close);
        list.addEventListener('focusin', focus);
        list.addEventListener('focusout', blur);
        addEventListener('scroll', scroll, { passive: true });
        return () => {
          list.removeEventListener('pointermove', move);
          list.removeEventListener('pointerleave', close);
          list.removeEventListener('focusin', focus);
          list.removeEventListener('focusout', blur);
          removeEventListener('scroll', scroll);
          clearTimeout(settle); prev.remove();
          sec.classList.remove('wx-live'); list.classList.remove('is-hot');
          rows.forEach((x) => x.classList.remove('is-on'));
        };
      });
    })();
    return () => { gone = true; mm?.revert(); };
  }, [rtl, view]);
  return null;
}
