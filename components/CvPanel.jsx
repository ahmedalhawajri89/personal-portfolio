'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { T } from '../lib/i18n';
import { loadMotion, MOTION_OK, motionWanted } from '../lib/motion';
import Icon from './Icons';

export const CV_FILE = '/cv/Ahmed-Al-Hawajri-CV.pdf';
// The PDF's pages drawn as pictures, so the résumé reads as paper in every
// browser (a phone shows an embedded PDF as one grey page, or not at all).
// Made from the PDF by scripts/cv-pages.py; run it again whenever the PDF
// changes, or the pictures will show the old one.
const PAGES = [
  { src: '/cv/page-1.webp', w: 1240, h: 1755 },
  { src: '/cv/page-2.webp', w: 1240, h: 1755 },
];
// The document's own sections, as measured in the PDF: the page, the top of
// the heading and its two sides, in percent of the page. They drive the index
// above the pages and the marker drawn over a heading. Measure them again if
// the PDF changes. The names are in lib/i18n.js (cv.parts), in this order.
const PARTS = [
  { page: 0, y: 16.99, x: 8.07, w: 22.75 },
  { page: 0, y: 26.88, x: 8.07, w: 16.44 },
  { page: 0, y: 47.72, x: 8.07, w: 9.23 },
  { page: 1, y: 47.1, x: 8.07, w: 10.06 },
  { page: 1, y: 52.35, x: 8.07, w: 10.95 },
];
// Where each fact goes when it is followed.
const HREF = {
  mail: (x) => `mailto:${x}`,
  whatsapp: (x) => `https://wa.me/${x.replace(/\D/g, '')}`,
  github: (x) => `https://${x}`,
};

/**
 * The CV, shown rather than merely linked. A button anywhere on the page
 * opens it; the viewer itself is mounted on <body>, outside whatever section
 * holds the button, so nothing that moves or fades that section can reach it.
 */
export function CvButton({ lang, variant = 'ghost', compact = false }) {
  const t = T[lang].cv;
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const close = () => { setOpen(false); btn.current?.focus(); };
  return (
    <>
      {compact ? (
        <button ref={btn} onClick={() => setOpen(true)} aria-label={t.btn} title={t.btn} className="icon-btn" aria-haspopup="dialog">
          <Icon name="fileText" size={16} />
        </button>
      ) : (
        <button ref={btn} onClick={() => setOpen(true)} className={`btn btn-${variant}`} aria-haspopup="dialog">
          <Icon name="fileText" size={16} />{t.btn}
        </button>
      )}
      {open && createPortal(<CvViewer lang={lang} onClose={close} />, document.body)}
    </>
  );
}

/* The résumé as a file on a desk. One side is the cover: the photo, the
   name, the facts, each one something to act on, and the two ways to take
   the document away. The other is the desk with the pages on it, under an
   index of the document's own sections: a section's tab brings it up and
   draws the marker over its heading, and the tabs follow the reading.

   The sheet is wiped up from the bottom, the name rises out of its mask,
   the facts follow, and the pages are laid down one after the other, each
   turning straight as it lands. Closing plays it backwards, quicker. For
   reduced motion it simply appears and goes. */
function CvViewer({ lang, onClose }) {
  const t = T[lang].cv;
  const rtl = lang === 'ar';
  const root = useRef(null);
  const desk = useRef(null);
  const tl = useRef(null);
  const leaving = useRef(false);
  const [part, setPart] = useState(-1);
  const held = useRef(false);
  const [copied, setCopied] = useState(false);

  const close = () => {
    if (leaving.current) return;
    leaving.current = true;
    if (tl.current) tl.current.timeScale(1.8).reverse().eventCallback('onReverseComplete', onClose);
    else onClose();
  };

  // The page behind stands still, Escape closes, and focus stays inside.
  useEffect(() => {
    const el = root.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let lenis;
    if (motionWanted()) loadMotion().then((m) => { lenis = m.lenis; lenis?.stop(); });
    el.querySelector('.cvx-sheet').focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const f = el.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; lenis?.start(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The entrance, reversed for the exit.
  useEffect(() => {
    let gone = false;
    if (!matchMedia(MOTION_OK).matches) return;
    loadMotion().then(({ gsap }) => {
      if (gone || !root.current) return;
      const el = root.current;
      const $ = (s) => el.querySelectorAll(s);
      const lean = rtl ? -1 : 1;
      tl.current = gsap.timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(el.querySelector('.cvx-veil'), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' })
        .fromTo(el.querySelector('.cvx-sheet'),
          { clipPath: 'inset(100% -14px -14px -14px)' },
          { clipPath: 'inset(0% -14px -14px -14px)', duration: 0.85, ease: 'expo.inOut' }, 0.05)
        .from($('.cvx-rise'), { yPercent: 110, duration: 0.9, stagger: 0.07 }, 0.6)
        .from($('.cvx-in'), { y: 18, opacity: 0, duration: 0.7, stagger: 0.05 }, 0.75)
        .from($('.cvx-page'), {
          y: 140, rotation: (i) => (i % 2 ? -3 : 4) * lean, opacity: 0, duration: 1.1, stagger: 0.14, ease: 'expo.out',
        }, 0.55);
    });
    return () => { gone = true; tl.current?.kill(); };
  }, [rtl]);

  // The section being read, for the index. The desk scrolls on a wide
  // screen; on a phone the whole sheet does. A tab that was pressed stays lit
  // until the reader scrolls: the last sections may not reach the top.
  const scroller = () => (matchMedia('(min-width: 900px)').matches ? desk.current : root.current.querySelector('.cvx-sheet'));
  const marks = () => [...desk.current.querySelectorAll('.cvx-hl')];
  useEffect(() => {
    const el = scroller();
    const free = () => { held.current = false; };
    const read = () => {
      if (held.current) return;
      const line = el.getBoundingClientRect().top + el.clientHeight * 0.4;
      let k = -1;
      marks().forEach((m, n) => { if (m.getBoundingClientRect().top < line) k = n; });
      setPart(k);
    };
    const ev = ['wheel', 'touchmove', 'keydown', 'pointerdown'];
    el.addEventListener('scroll', read, { passive: true });
    ev.forEach((x) => el.addEventListener(x, free, { passive: true }));
    return () => { el.removeEventListener('scroll', read); ev.forEach((x) => el.removeEventListener(x, free)); };
  }, []);
  const go = (k) => {
    const el = scroller(), m = marks()[k];
    held.current = true;
    setPart(k);
    const top = el.scrollTop + m.getBoundingClientRect().top - el.getBoundingClientRect().top - (el === desk.current ? 40 : 90);
    el.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const copy = async (txt) => {
    try { await navigator.clipboard.writeText(txt); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  return (
    <div ref={root} className="cvx" data-lenis-prevent>
      <div className="cvx-veil" onClick={close} aria-hidden="true" />
      <div className="cvx-sheet" role="dialog" aria-modal="true" aria-labelledby="cvx-name" tabIndex={-1}>
        <aside className="cvx-side">
          <div className="cvx-head">
            <p className="sec-label">{t.title}</p>
            <button type="button" onClick={close} className="cvx-x" aria-label={T[lang].detail.close}><Icon name="x" size={18} /></button>
          </div>

          <div className="cvx-who">
            <img src="/ahmed.webp" alt="" width="400" height="400" decoding="async" />
            <div>
              <h2 id="cvx-name" className="cvx-name"><span className="cvx-mask"><span className="cvx-rise">{t.name}</span></span></h2>
              <p className="cvx-role"><span className="cvx-mask"><span className="cvx-rise">{t.role}</span></span></p>
            </div>
          </div>

          <ul className="cvx-facts">
            {t.facts.map(([icon, txt]) => {
              const lat = /^[\x20-\x7E]+$/.test(txt);
              const href = HREF[icon]?.(txt);
              const body = (<><span className="cvx-ico"><Icon name={icon} size={15} /></span><span className={lat ? 'lat' : undefined}>{txt}</span></>);
              return (
                <li key={txt} className="cvx-in">
                  {href
                    ? <a href={href} target={icon === 'mail' ? undefined : '_blank'} rel="noopener noreferrer" className="cvx-fact">{body}</a>
                    : <span className="cvx-fact">{body}</span>}
                  {icon === 'mail' && (
                    <button type="button" className="cvx-copy" onClick={() => copy(txt)} aria-label={copied ? t.copied : t.copy} title={copied ? t.copied : t.copy}>
                      <Icon name={copied ? 'check' : 'copy'} size={17} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="cvx-acts cvx-in">
            <a href={CV_FILE} download className="cvx-dl"><span>{t.download}</span><i aria-hidden="true"><Icon name="download" size={20} /><Icon name="download" size={20} /></i></a>
            <a href={CV_FILE} target="_blank" rel="noopener noreferrer" className="cvx-open">{t.open}<Icon name="external" size={16} /></a>
          </div>
          <p className="cvx-meta cvx-in">{t.meta}</p>
        </aside>

        <div className="cvx-desk">
          <nav className="cvx-bar" aria-label={t.index}>
            {t.parts.map((x, k) => <button key={x} type="button" aria-current={part === k ? 'true' : undefined} onClick={() => go(k)}>{x}</button>)}
          </nav>
          <div className="cvx-paper" ref={desk} tabIndex={0} aria-label={t.title}>
            {PAGES.map((p, k) => (
              <div key={p.src} className="cvx-page">
                <img src={p.src} width={p.w} height={p.h} alt={`${t.title}, ${t.page} ${k + 1}`} decoding="async" />
                {PARTS.map((m, n) => m.page === k && (
                  <span key={n} className={`cvx-hl${part === n ? ' is-on' : ''}`} style={{ top: `${m.y - 0.25}%`, left: `${m.x - 0.7}%`, width: `${m.w + 1.4}%` }} aria-hidden="true" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
