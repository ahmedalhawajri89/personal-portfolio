'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { MOTION_OK } from '../lib/motion';

const keyOf = (path) => (path.endsWith('/') ? path : `${path}/`);

/* The cut between pages: a project opens as its printed file.

   Leaving: a ground in the project's hue rises, and a sheet of the site's
   paper on it. The product's window lands on the sheet, the name rises, very large, and a bar under it draws while the page loads.

   Arriving: the new page first paints the same file at rest. The bar
   completes, then the name, the bar and the window travel to the places
   they hold on the case study and the sheet dissolves off it: what was the
   cover is now the page. The home page, which has no such places, is
   uncovered by the file lifting away.

   The pages are separate documents, so the two halves meet through
   sessionStorage: the click leaves a note, and the boot script of the next
   page reads it before first paint (html.curtain-in, and html.from-card on a
   case study). Each page draws its own file (`here`); the leaving page draws
   that of the page it is going to, looked up in `routes` (lib/routes.js),
   and a link to a page with none gets the bare sheet.

   Only plain clicks on links to another page here are taken: a new tab, a
   modified click, a download, an in-page anchor or another site all go as
   the browser sends them. Off for reduced motion and on phones. If script
   fails on the next page, a CSS timer uncovers it anyway. */
export default function Curtain({ routes = {}, here }) {
  const el = useRef(null);
  const [to, setTo] = useState(null);
  const card = to || routes[here] || null;

  useEffect(() => {
    const html = document.documentElement;
    const rtl = html.dir === 'rtl';
    let gsap, tl, left;
    const ok = matchMedia(MOTION_OK).matches;
    const get = () => (gsap ? Promise.resolve(gsap) : import('gsap').then((m) => (gsap = m.gsap)));
    const $ = (s) => el.current.querySelector(s);
    // GSAP is told never to smooth a late frame while the page scrolls
    // (lib/motion.js); around a page change late frames are the rule.
    const smooth = (g) => g.ticker.lagSmoothing(200, 33);
    const restore = (g) => { if (html.classList.contains('lenis')) g.ticker.lagSmoothing(0); };
    const tidy = () => {
      el.current.style.visibility = '';
      el.current.querySelectorAll('[style]').forEach((n) => n.removeAttribute('style'));
    };

    const arrive = (g) => {
      smooth(g);
      el.current.style.visibility = 'visible';
      const reveal = () => html.classList.remove('curtain-in');
      tl = g.timeline({ onComplete: () => { reveal(); tidy(); restore(g); } });
      if ($('.ct-bar')) tl.to($('.ct-bar'), { scaleX: 1, duration: 0.35, ease: 'power2.out' }, 0);

      const h1 = document.querySelector('.cs-name'), name = $('.ct-name');
      if (!html.classList.contains('from-card') || !h1 || !name || scrollY > 4) {
        tl.call(reveal, null, 0.45).to(el.current.children, { yPercent: 0, y: -innerHeight * 1.1, duration: 0.85, ease: 'expo.inOut' }, 0.35);
        return;
      }

      // The name, onto the page's own name: same face, so a move and a scale.
      const from = $('.ct-up').getBoundingClientRect();
      const at = h1.querySelector('.cs-rise').getBoundingClientRect();
      const scale = parseFloat(getComputedStyle(h1).fontSize) / parseFloat(getComputedStyle(name).fontSize);
      const go = { duration: 0.85, ease: 'expo.inOut' };
      const T = 0.3;
      tl.to(name, { x: rtl ? at.right - from.right : at.left - from.left, y: at.top - from.top, scale, transformOrigin: rtl ? '100% 0' : '0 0', ...go }, T);

      // The bar, onto the bar under it.
      const b = $('.ct-bar'), w = b.offsetWidth, br = b.parentNode.getBoundingClientRect(), hr = h1.getBoundingClientRect();
      const bw = Math.min(200, hr.width * 0.42);
      tl.to(b, { x: rtl ? hr.right - br.right : hr.left - br.left, y: hr.bottom - 7 - (br.top + b.offsetTop), width: bw, height: 7, ...go }, T);

      // The window, onto the page's window.
      const win = $('.ct-win'), pw = document.querySelector('.cs-art .ps-win');
      if (win && pw) {
        const s = win.getBoundingClientRect(), e = pw.getBoundingClientRect(), bar = pw.querySelector('.ps-bar');
        g.set(win, { left: s.left, top: s.top, right: 'auto', width: s.width, height: s.height });
        tl.to(win, { left: e.left, top: e.top, width: e.width, height: e.height, boxShadow: '0px 0px 0 transparent', ...go }, T);
        if (bar) tl.to($('.ct-wbar'), { height: bar.offsetHeight, ...go }, T);
        // The page's phone and board come up around it as it lands.
        tl.to(win, { opacity: 0, duration: 0.3, ease: 'none' }, T + 0.85);
      }
      tl.to($('.ct-strip'), { yPercent: -150, duration: 0.5, ease: 'expo.in' }, T - 0.1)
        .to($('.ct-paper'), { inset: -2, duration: 0.6, ease: 'expo.inOut' }, T)
        .set($('.ct-hue'), { opacity: 0 }, T + 0.62)
        .to($('.ct-paper'), { opacity: 0, duration: 0.35, ease: 'none' }, T + 0.62)
        .call(reveal, null, T + 0.7);
    };

    if (html.classList.contains('curtain-in') && html.dataset.curtain !== 'lines') {
      // The places are measured once the name's face is in.
      const face = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 500))]) : null;
      Promise.all([get(), face]).then(([g]) => { if (el.current) arrive(g); });
    }

    // Which page a link opens, if this is ours to take.
    const target = (e) => {
      const a = e.target.closest?.('a[href]');
      // The language link has its own cut (components/LangFx.jsx).
      if (!ok || !a || a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('hreflang')) return null;
      const url = new URL(a.href, location.href);
      return url.origin !== location.origin || url.pathname === location.pathname ? null : url;
    };

    // A link about to be pressed: its page and picture are fetched early.
    const seen = new Set();
    const onOver = (e) => {
      const url = target(e);
      if (!url || seen.has(url.pathname)) return;
      seen.add(url.pathname);
      const l = document.createElement('link');
      l.rel = 'prefetch'; l.href = url.pathname;
      document.head.appendChild(l);
      const r = routes[keyOf(url.pathname)];
      if (r?.img) new Image().src = r.img;
      get();
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = target(e);
      if (!url) return;
      e.preventDefault();
      if (left) return;
      left = true;
      try { sessionStorage.setItem('curtain', '1'); } catch {}
      flushSync(() => setTo(routes[keyOf(url.pathname)] || { plain: true }));
      get().then((g) => {
        smooth(g);
        const H = innerHeight;
        el.current.style.visibility = 'visible';
        const t = g.timeline({ onComplete: () => { location.href = url.href; } })
          .from($('.ct-hue'), { y: H, duration: 0.6, ease: 'expo.inOut' }, 0)
          .from($('.ct-paper'), { y: H, duration: 0.7, ease: 'expo.inOut' }, 0.1);
        if ($('.ct-strip')) {
          t.from($('.ct-strip'), { y: H, duration: 0.7, ease: 'expo.inOut' }, 0.1)
            .from($('.ct-up'), { yPercent: 115, duration: 0.6, ease: 'expo.out' }, 0.5)
            .fromTo($('.ct-bar'), { scaleX: 0 }, { scaleX: 0.62, duration: 0.5, ease: 'power3.out' }, 0.6);
          // A slow page: the bar keeps creeping rather than standing still.
          g.to($('.ct-bar'), { scaleX: 0.8, duration: 3, ease: 'power1.out', delay: 1.12 });
        }
        if ($('.ct-win')) t.from($('.ct-win'), { y: H, rotate: rtl ? -5 : 5, duration: 0.8, ease: 'expo.out' }, 0.35);
      });
    };
    // Back to a page kept in memory: it comes back as it was left, the file
    // down. Put it away.
    const onShow = (e) => {
      if (!e.persisted) return;
      left = false;
      html.classList.remove('curtain-in');
      if (gsap && el.current) gsap.killTweensOf(el.current.querySelectorAll('*'));
      if (el.current) tidy();
      setTo(null);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pageshow', onShow);
    return () => {
      tl?.kill();
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pageshow', onShow);
    };
  }, [routes]);

  return (
    <div className={`curtain${card && !card.img ? ' ct-home' : ''}`} ref={el} aria-hidden="true" style={card?.hue ? { '--c': card.hue } : undefined}>
      <div className="ct-hue" />
      <div className="ct-paper" />
      {card && !card.plain && (
        <>
          <div className="ct-strip">{card.n && <span className="lat">{card.n}</span>}<span>{card.kind}</span>{card.host && <span className="lat">{card.host}</span>}</div>
          <div className="ct-title">
            <p className="ct-name"><span className="ct-up">{card.name}</span></p>
            <i className="ct-bar" />
          </div>
          {card.img && (
            <div className="ct-win">
              <div className="ct-wbar"><i /><i /><i /><span>{card.host}</span></div>
              <div className="ct-view"><img src={card.img} alt="" decoding="sync" fetchPriority="high" /></div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
