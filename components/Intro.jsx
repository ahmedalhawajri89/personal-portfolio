'use client';

import Year from './Year';
import { useEffect, useRef } from 'react';

/* The loader that opens a visit. The first home page of a session starts
   behind a sheet of the page's own dotted paper. The letters of the name drop
   onto it one by one as keyboard keys, the same keys as the toolkit, each
   pressed as it lands. A line types out under them: who this is and what he
   does. The count and the line along the foot follow what has really arrived
   (the fonts, then everything else). When the page is in and the keys are
   typed, the keys part to the sides, the middle one spins away, and the paper
   opens down the middle like two doors onto the page.

   Latin letters in English, the letters of أحمد in Arabic: a key shows one
   letter on its own, as a real keyboard does. The boot script decides whether
   the loader runs at all (html.intro: once a visit, home page only, wide
   screens only, never for reduced motion), so the paper is already over the
   first paint. If script fails after that, a CSS timer takes it away
   regardless (globals.css, .intro-panel). The panel's class must never be
   `intro` itself: that is the flag on <html>, and a rule for it would hide the
   whole page. */
const GLYPHS = ['⌘', '⇧', 'fn', '⌥', '↵'];

export default function Intro({ name, role, word, line, rtl }) {
  // One key per letter; Array.from keeps each letter whole.
  const keys = Array.from(word);
  const root = useRef(null);
  const num = useRef(null);
  const typed = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('intro')) return;
    let gone = false, tl, tick, gsapRef, blink;
    const begin = performance.now();

    (async () => {
      const [{ gsap }, { CustomEase }] = await Promise.all([import('gsap'), import('gsap/CustomEase')]);
      gsap.registerPlugin(CustomEase);
      gsapRef = gsap;
      if (gone || !root.current) return;
      const el = root.current;
      const ks = Array.from(el.querySelectorAll('.ik-key'));
      const bar = el.querySelector('.ip-bar i');
      const caret = el.querySelector('.ik-caret');
      // A drop that lands a touch past its mark and settles back: a key set down.
      const slam = CustomEase.create('ik-slam', 'M0,0 C0.12,0.6 0.2,1.08 0.36,1.04 0.52,1 0.7,1 1,1');

      gsap.from(el.querySelectorAll('.ip-line'), { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.1 });
      blink = gsap.to(caret, { autoAlpha: 0, duration: 0.45, repeat: -1, yoyo: true, ease: 'steps(1)' });

      // The keys fall in reading order, each pressed once it lands, and the
      // line types out after the last one.
      const STEP = 0.3;
      const tilt = [-14, 9, -6, 12, -10];
      const order = ks; // the row is laid out in reading order already (dir on the row)
      gsap.set(order, { y: () => -innerHeight * 0.7, rotate: (k) => tilt[k % tilt.length], autoAlpha: 0 });
      const keysTl = gsap.timeline({ delay: 0.25 });
      order.forEach((k, i) => {
        const at = i * STEP;
        keysTl
          .to(k, { y: 0, rotate: 0, autoAlpha: 1, duration: 0.5, ease: slam }, at)
          .to(k, { y: 7, '--ik-sh': '2px', duration: 0.08, ease: 'power2.in' }, at + 0.42)
          .to(k, { y: 0, '--ik-sh': '9px', duration: 0.3, ease: 'back.out(3)' }, at + 0.5);
      });
      const chars = { n: 0 };
      keysTl.to(chars, {
        n: line.length, duration: Math.min(1.2, line.length * 0.026), ease: 'none',
        onUpdate: () => { if (typed.current) typed.current.textContent = line.slice(0, Math.round(chars.n)); },
      }, order.length * STEP);

      const shown = { v: 0 };
      let target = 12;
      const raise = (v) => { target = Math.max(target, v); };
      document.fonts?.ready.then(() => raise(62));
      if (document.readyState === 'complete') raise(100);
      else window.addEventListener('load', () => raise(100), { once: true });
      // A page that never fires load still opens.
      const cap = setTimeout(() => raise(100), 3200);
      tick = () => {
        // Ease toward what has arrived; never past it, never backwards. The
        // step is scaled by the frame's length, so a slow device counts at
        // the same pace in fewer frames.
        const r = gsap.ticker.deltaRatio(60);
        const t = performance.now() - begin;
        shown.v = Math.min(target, shown.v + ((target - shown.v) * 0.07 + 0.12) * r);
        if (num.current) num.current.textContent = String(Math.floor(shown.v)).padStart(3, '0');
        if (bar) bar.style.transform = `scaleX(${(shown.v / 100).toFixed(3)})`;
        if ((shown.v >= 99.5 && keysTl.progress() === 1) || t > 4800) {
          gsap.ticker.remove(tick);
          clearTimeout(cap);
          lift(gsap, ks);
        }
      };
      gsap.ticker.add(tick);
    })();

    const lift = (gsap, ks) => {
      const el = root.current;
      if (!el || gone) return;
      blink?.kill();
      if (num.current) num.current.textContent = '100';
      const mid = Math.floor(ks.length / 2);
      // Keys left of the middle go left, the rest go right, on screen.
      const box = (k) => k.getBoundingClientRect();
      const cx = innerWidth / 2;
      const left = ks.filter((k, i) => i !== mid && box(k).left + box(k).width / 2 < cx);
      const right = ks.filter((k, i) => i !== mid && !left.includes(k));
      // As the doors start to open the flag changes to intro-out, which keeps
      // the doors on screen but lets the hero (waiting on `intro`) build behind them.
      tl = gsap.timeline({ onComplete: () => html.classList.remove('intro', 'intro-out') })
        .set(el.querySelector('.ip-bar i'), { transform: 'scaleX(1)' })
        .to(el.querySelectorAll('.ip-line, .ik-typed, .ip-bar'), { autoAlpha: 0, duration: 0.3 }, 0.2)
        .to(left, { x: -innerWidth * 0.6, rotate: -18, duration: 1, ease: 'expo.inOut', stagger: { each: 0.03, from: 'end' } }, 0.3)
        .to(right, { x: innerWidth * 0.6, rotate: 18, duration: 1, ease: 'expo.inOut', stagger: 0.03 }, 0.3)
        .to(ks[mid], { scale: 0, rotate: 90, duration: 0.6, ease: 'back.in(2)' }, 0.3)
        .set(el, { '--ik-seam': '1.5px' }, 0.4)
        .call(() => { html.classList.add('intro-out'); html.classList.remove('intro'); }, null, 0.35)
        .to(el.querySelector('.ik-half.l'), { xPercent: -101, duration: 1.15, ease: 'expo.inOut' }, 0.4)
        .to(el.querySelector('.ik-half.r'), { xPercent: 101, duration: 1.15, ease: 'expo.inOut' }, 0.4)
        // The page under it settles into frame as the doors open.
        .fromTo(document.querySelector('main'), { scale: 1.03, filter: 'blur(6px)', transformOrigin: '50% 30%' },
          { scale: 1, filter: 'blur(0px)', duration: 1.3, ease: 'expo.out', clearProps: 'transform,filter' }, 0.6);
    };
    return () => { gone = true; tl?.kill(); html.classList.remove('intro-out'); blink?.kill(); if (tick && gsapRef) gsapRef.ticker.remove(tick); };
  }, [rtl, line, word]);

  const mid = Math.floor(keys.length / 2);
  const glyphs = keys.length === GLYPHS.length ? GLYPHS : [...GLYPHS.slice(0, keys.length - 1), GLYPHS[GLYPHS.length - 1]];
  return (
    <div className="intro-panel" ref={root} aria-hidden="true">
      <div className="ik-half l" />
      <div className="ik-half r" />

      <div className="ip-row">
        <p className="ip-mask"><span className="ip-line ip-brand">
          <svg className="ip-mark" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="14" className="intro-bg" />
            <path className="intro-a" d="M12 50 L27 14 V50 M52 14 V50" />
          </svg>
          {name}
        </span></p>
        <p className="ip-mask"><span className="ip-line lat">©<Year /></span></p>
      </div>

      <div className="ik-stage">
        <div className="ik-keys" dir={rtl ? 'rtl' : 'ltr'}>
          {keys.map((k, i) => (
            <span key={i} className={`ik-key${i === mid ? ' is-mid' : ''}`}><small className="lat">{glyphs[i]}</small>{k}</span>
          ))}
        </div>
        <p className="ik-typed" dir={rtl ? 'rtl' : 'ltr'}><span ref={typed} /><i className="ik-caret" /></p>
      </div>

      <div>
        <div className="ip-row">
          <p className="ip-mask"><span className={`ip-line ip-role${rtl ? '' : ' lat'}`}>{role}</span></p>
          <p className="ip-mask"><span className="ip-line ip-count lat"><b ref={num}>000</b>%</span></p>
        </div>
        <div className="ip-bar"><i /></div>
      </div>
    </div>
  );
}
