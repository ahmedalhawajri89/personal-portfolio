'use client';

import { useEffect, useRef } from 'react';
import { MOTION_OK, whenIdle } from '../lib/motion';

const NAME = { ar: 'العربية', en: 'English' };
const KEY = { ar: 'ع', en: 'EN' };

/* The change of language, on the site's own paper and keys.

   Leaving: a sheet of dotted paper slides over the page in the direction
   this page reads (left to right in English, right to left in Arabic), its
   leading edge inked with the accent. On it sit two keys, EN and ع: the
   one for this language is down; it springs up, the other is pressed, and
   the other language's name rises under them -- the Arabic name drawn out
   with a kashida, the English one condensed.

   Arriving: the new page is covered from its first paint. The name settles
   (the kashida draws in; the English widens), the keys drop away, and the
   sheet leaves in the new page's reading direction, so the turn from one
   direction to the other happens in the motion itself.

   The reader lands where they were: the click carries the section in view
   as the address's #hash, on phones too, where there is no animation.

   The two pages are separate documents, so they meet the way the page
   curtain's halves do (components/Curtain.jsx): the click leaves a note,
   `curtain` = `lines:keys`, and the next page's boot script reads it before
   first paint, marking <html> curtain-in with data-curtain="lines". The
   hero waits for that class to go. A CSS timer uncovers the page anyway if
   script fails. Off for reduced motion. */

// Each name in the face its own page sets it in. The English page has no
// Arabic face in its stack, so the Arabic name asks for it by name.
const FACE = { ar: '700 100px AlexArFx', en: '600 100px Bricolage' };
const fontOf = (l) => (document.fonts ? document.fonts.load(FACE[l], NAME[l]).catch(() => {}) : Promise.resolve());
const within = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
const frames = (n) => new Promise((r) => { const f = () => (--n <= 0 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });

// The section the reader is in: the last one whose top has passed a third
// of the way down the screen.
function hereId() {
  let id = '';
  document.querySelectorAll('section[id]').forEach((s) => {
    if (s.id.startsWith('_') || !s.offsetHeight || s.closest('header,nav,[aria-hidden="true"]')) return;
    if (s.getBoundingClientRect().top <= innerHeight * 0.34) id = s.id;
  });
  // at the very end of the page the last section never reaches that line
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) {
    document.querySelectorAll('section[id]').forEach((s) => { if (!s.id.startsWith('_') && s.offsetHeight && s.getBoundingClientRect().top < innerHeight * 0.75) id = s.id; });
  }
  return scrollY < innerHeight * 0.4 ? '' : id;
}

function Name({ l }) {
  if (l !== 'ar') return NAME.en;
  // العرب + kashida + ية : the stretch sits between ب and ي
  return <>العرب{'‍'}<span className="lk-k"><span>{'ـ'.repeat(40)}</span></span>{'‍'}ية</>;
}

export default function LangFx({ lang }) {
  const root = useRef(null);
  const rtl = lang === 'ar';

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    let gsap, tl;
    const get = () => (gsap ? Promise.resolve(gsap) : import('gsap').then((m) => (gsap = m.gsap)));
    const $ = (s) => el.querySelector(s);
    const sheet = () => $('.lk-sheet');
    const key = (l) => $(`.lk-key[data-l="${l}"]`);
    const name = (l) => $(`.lk-name[data-l="${l}"]`);
    // GSAP is told never to smooth a late frame while the page scrolls
    // (lib/motion.js); the frames around a page change are the latest
    // there are, so during the cut a late frame is smoothed.
    const smooth = (g) => g.ticker.lagSmoothing(200, 33);
    const restore = (g) => { if (html.classList.contains('lenis')) g.ticker.lagSmoothing(0); };
    const press = (g, k, down) => g.to(k, { '--lk-d': down ? 1 : 0, duration: down ? 0.14 : 0.6, ease: down ? 'power2.in' : 'elastic.out(1,0.45)' });

    // The section carried in the address, reached under the sheet. The page
    // scrolls smoothly by default and its sections settle their heights
    // late, so the jump is instant and made again just before the reveal.
    const land = () => {
      const t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!t) return;
      const was = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      const y = t.getBoundingClientRect().top + scrollY - 72;
      window.scrollTo(0, y);
      window.__lenis?.scrollTo?.(y, { immediate: true, force: true });
      html.style.scrollBehavior = was;
    };

    // Arriving from a switch without the sheet (phones, reduced motion): the
    // browser's own jump to the #hash is smooth and runs before the page has
    // its full height, so it stops short. Land again as the page settles.
    let fromSwitch = false;
    try { fromSwitch = sessionStorage.getItem('lang-land') === '1'; sessionStorage.removeItem('lang-land'); } catch {}
    const timers = [];
    if (fromSwitch && location.hash) {
      land();
      [120, 400, 900, 1600].forEach((ms) => timers.push(setTimeout(land, ms)));
      if (document.fonts) document.fonts.ready.then(land);
      window.addEventListener('load', land, { once: true });
      // the reader taking over ends it
      const stop = () => { timers.forEach(clearTimeout); };
      ['touchstart', 'wheel', 'keydown'].forEach((t) => window.addEventListener(t, stop, { once: true, passive: true }));
    }

    // Arriving: the sheet is already down with this language's key pressed.
    if (html.classList.contains('curtain-in') && html.dataset.curtain === 'lines') {
      land();
      Promise.all([get(), within(fontOf(lang), 500)]).then(() => frames(2)).then(() => {
        const g = gsap;
        smooth(g);
        land();
        const n = name(lang);
        tl = g.timeline({
          onComplete: () => {
            restore(g);
            html.classList.remove('curtain-in');
            delete html.dataset.curtain;
            delete html.dataset.lfx;
            g.set([el, sheet(), n, n.querySelector('.lk-k'), $('.lk-keys'), key('ar'), key('en')].filter(Boolean), { clearProps: 'all' });
          },
        })
          .set(el, { visibility: 'visible' });
        if (lang === 'ar') tl.to(n.querySelector('.lk-k'), { width: 0, duration: 0.7, ease: 'expo.inOut' }, 0.1);
        else tl.fromTo(n, { fontStretch: '75%' }, { fontStretch: '100%', duration: 0.7, ease: 'expo.inOut' }, 0.1);
        tl.to($('.lk-keys'), { y: 30, opacity: 0, duration: 0.4, ease: 'power3.in' }, 0.65)
          .to(n, { yPercent: 40, opacity: 0, duration: 0.4, ease: 'power3.in' }, 0.7)
          // the new reading direction: Arabic sweeps off to the left, English to the right
          .call(land, null, 0.8)
          // what waits for the cover (the hero) starts as the sheet moves, so
          // the page is building behind it rather than empty when it is gone
          .call(() => html.classList.remove('curtain-in'), null, 0.9)
          .to(sheet(), { xPercent: rtl ? -104 : 104, duration: 0.85, ease: 'expo.inOut' }, 0.85);
      });
    }

    // Leaving: carry the section along, cover the page, swap the keys, go.
    const onClick = (e) => {
      const a = e.target.closest?.('a[hreflang]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const id = hereId();
      const url = a.href.split('#')[0] + (id ? `#${id}` : '');
      if (!matchMedia(MOTION_OK).matches) {
        try { if (id) sessionStorage.setItem('lang-land', '1'); } catch {}
        location.href = url; return;
      }
      try { sessionStorage.setItem('curtain', 'lines:keys'); } catch {}
      html.dataset.lfx = 'keys';
      const to = a.getAttribute('hreflang');
      Promise.all([get(), within(fontOf(to), 300)]).then(() => {
        const g = gsap;
        smooth(g);
        const n = name(to);
        const t = g.timeline({ onComplete: () => { location.href = url; } })
          .set(el, { visibility: 'visible' })
          .set(key(lang), { '--lk-d': 1 })
          .set(key(to), { '--lk-d': 0 })
          // this page's reading direction: English comes in from the left, Arabic from the right
          .fromTo(sheet(), { xPercent: rtl ? 104 : -104 }, { xPercent: 0, duration: 0.7, ease: 'expo.inOut' })
          .fromTo($('.lk-keys'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, '-=0.25')
          .add(press(g, key(lang), false), '+=0.05')
          .add(press(g, key(to), true), '<0.08')
          .fromTo(n, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'expo.out' }, '<');
        if (to === 'ar') t.fromTo(n.querySelector('.lk-k'), { width: 0 }, { width: '1.1em', duration: 0.6, ease: 'expo.out' }, '<0.1');
        else t.fromTo(n, { fontStretch: '100%' }, { fontStretch: '75%', duration: 0.6, ease: 'expo.out' }, '<0.1');
        t.to({}, { duration: 0.1 });
      });
    };

    // Back to a page kept in memory: it comes back uncovered.
    const onShow = (e) => {
      if (!e.persisted) return;
      html.classList.remove('curtain-in');
      delete html.dataset.curtain;
      delete html.dataset.lfx;
      get().then((g) => g.set(el.querySelectorAll('*'), { clearProps: 'all' }).set(el, { clearProps: 'all' }));
    };

    // Ready before it is asked for: GSAP, the other language's face, and the
    // other page itself, so the click moves at once and the page behind the
    // sheet comes from the cache.
    const cancel = whenIdle(() => {
      get();
      const other = lang === 'ar' ? 'en' : 'ar';
      fontOf(other);
      const a = document.querySelector('a[hreflang]');
      if (a && !document.querySelector(`link[rel="prefetch"][href="${a.getAttribute('href')}"]`)) {
        const l = document.createElement('link');
        l.rel = 'prefetch'; l.href = a.getAttribute('href');
        document.head.appendChild(l);
      }
    });

    document.addEventListener('click', onClick);
    window.addEventListener('pageshow', onShow);
    return () => { timers.forEach(clearTimeout); cancel(); tl?.kill(); document.removeEventListener('click', onClick); window.removeEventListener('pageshow', onShow); };
  }, [lang, rtl]);

  return (
    <div className="lfx" ref={root} aria-hidden="true">
      <div className="lk-sheet">
        <div className="lk-keys">
          {['en', 'ar'].map((l) => (
            <span key={l} data-l={l} className={`lk-key${l === lang ? ' is-here' : ''}${l === 'en' ? ' lat' : ''}`}>{KEY[l]}</span>
          ))}
        </div>
        <div className="lk-names">
          {['ar', 'en'].map((l) => (
            <span key={l} data-l={l} lang={l} className={`lk-name${l === lang ? ' is-here' : ''}`}><Name l={l} /></span>
          ))}
        </div>
      </div>
    </div>
  );
}
