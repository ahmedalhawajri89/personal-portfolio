'use client';

import { useEffect } from 'react';
import { loadMotion, MOTION_OK, motionWanted } from '../lib/motion';

/* The work index's entrance: the rows rise into place once, each rule drawn
   from the reading side, as the list is reached. What a row does under the
   mouse or the keyboard is CSS. Phones and reduced motion get the list
   simply there. */
export default function WorkIndex() {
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
    })();
    return () => { gone = true; mm?.revert(); };
  }, []);
  return null;
}
