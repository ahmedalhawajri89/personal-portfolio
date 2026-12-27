'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { T } from '../lib/i18n';
import { loadMotion, motionWanted } from '../lib/motion';
import Icon from './Icons';

/* Every screen of the project, for whoever wants to look around.

   On the page it is one card: what is inside, and a few of the screens laid
   over each other, which spread under the pointer. Nothing else loads.

   It opens a viewer over the page: the screens listed by section down one
   side, the chosen one in a window on the other. A screen is one entry in the
   list whatever its captures; language and device are switches on the window,
   so switching keeps the reader on the same screen. Arrow keys and a swipe
   turn the pages. On a phone the list is a sheet behind the counter. */
export default function Gallery({ lang, project, data, h, b, skip }) {
  const t = T[lang].detail;
  const { groups = {}, shots = [] } = data;
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const close = useCallback(() => { setOpen(false); btn.current?.focus(); }, []);

  // One entry per page, in the order of its sections.
  const pages = useMemo(() => {
    const by = new Map();
    shots.forEach((s) => by.set(s.key, [...(by.get(s.key) || []), s]));
    const order = Object.keys(groups);
    // The label up to its first pause, unless that leaves two screens alike.
    const full = (s) => (lang === 'ar' ? s.labelAr : s.labelEn);
    const short = (s) => full(s).split(/: |، |, /)[0];
    const seen = new Set();
    const name = (s) => { const x = `${s.group}/${short(s)}`; if (seen.has(x)) return full(s); seen.add(x); return short(s); };
    return [...by.entries()]
      .map(([key, all]) => {
        const s = all.find((x) => x.locale === lang) || all[0];
        return { key, all, group: s.group, name: name(s) };
      })
      .sort((x, y) => order.indexOf(x.group) - order.indexOf(y.group));
  }, [shots, groups, lang]);

  const deck = useMemo(() => {
    const wide = pages.map((p) => p.all.find((s) => s.device === 'desktop' && s.locale === lang)).filter((s) => s && s.key !== skip);
    const n = Math.min(5, wide.length);
    return Array.from({ length: n }, (_, i) => wide[Math.floor((i + 0.5) * wide.length / n)]);
  }, [pages, lang, skip]);

  return (
    <>
      <button ref={btn} type="button" className="gx-card" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span className="gx-copy">
          <span className="gx-h">{h}</span>
          <span className="gx-p">{b}</span>
          <span className="gx-go"><Icon name="layout" size={17} />{t.browse}</span>
        </span>
        <span className="gx-deck" aria-hidden="true" style={{ '--n': deck.length }}>
          {deck.map((s, i) => (
            <span key={s.file} className="gx-leaf" style={{ '--i': i }}>
              <span className="gx-dots"><i /><i /><i /></span>
              <img src={`/shots/${project}/${s.thumb}`} alt="" width={s.tw} height={s.th} loading="lazy" decoding="async" />
            </span>
          ))}
        </span>
      </button>
      {open && createPortal(<Viewer lang={lang} project={project} groups={groups} pages={pages} title={h} onClose={close} />, document.body)}
    </>
  );
}

function Viewer({ lang, project, groups, pages, title, onClose }) {
  const t = T[lang].detail;
  const rtl = lang === 'ar';
  const [at, setAt] = useState(0);
  const [device, setDevice] = useState(() => (matchMedia('(max-width: 767.98px)').matches ? 'mobile' : 'desktop'));
  const [loc, setLoc] = useState(lang);
  const [listed, setListed] = useState(false);   // the list, on a phone
  const [leaving, setLeaving] = useState(false);
  const [loaded, setLoaded] = useState('');
  const root = useRef(null);
  const swipe = useRef(null);

  const n = pages.length;
  const page = pages[at];
  const pick = (p, d, l) =>
    p.all.find((s) => s.device === d && s.locale === l) || p.all.find((s) => s.device === d) || p.all.find((s) => s.locale === l) || p.all[0];
  const cur = pick(page, device, loc);
  const src = (f) => `/shots/${project}/${f}`;
  const has = (d, l) => page.all.some((s) => s.device === d && s.locale === l);

  const go = useCallback((i) => { setAt((i + n) % n); if (listed) { setListed(false); root.current.focus(); } }, [n, listed]);
  const close = useCallback(() => {
    setLeaving(true);
    setTimeout(onClose, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200);
  }, [onClose]);

  // The page behind stands still.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let lenis, gone = false;
    if (motionWanted()) loadMotion().then((m) => { if (!gone) { lenis = m.lenis; lenis?.stop(); } });
    root.current.focus();
    return () => { gone = true; document.body.style.overflow = prev; lenis?.start(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); if (listed) setListed(false); else close(); }
      else if (e.key === 'ArrowRight') go(at + (rtl ? -1 : 1));
      else if (e.key === 'ArrowLeft') go(at + (rtl ? 1 : -1));
      else if (e.key === 'Tab') {
        const f = [...root.current.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')].filter((x) => x.offsetParent && getComputedStyle(x).visibility !== 'hidden');
        const first = f[0], last = f[f.length - 1], on = document.activeElement;
        if (!root.current.contains(on)) { e.preventDefault(); first.focus(); return; }
        if (e.shiftKey && (on === first || on === root.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && on === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [at, go, close, listed, rtl]);

  // The neighbours are fetched ahead, and the list follows the page.
  useEffect(() => {
    [1, -1].forEach((d) => { new Image().src = src(pick(pages[(at + d + n) % n], device, loc).file); });
    const list = root.current.querySelector('.gv-list');
    const row = list?.querySelector('[aria-current="true"]');
    if (row) list.scrollTop = row.offsetTop - list.clientHeight / 2 + row.offsetHeight / 2;
  }, [at, device, loc, listed]); // eslint-disable-line react-hooks/exhaustive-deps

  const touch = {
    onTouchStart: (e) => { swipe.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; },
    onTouchEnd: (e) => {
      if (!swipe.current) return;
      const dx = e.changedTouches[0].clientX - swipe.current[0], dy = e.changedTouches[0].clientY - swipe.current[1];
      swipe.current = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) go(at + ((dx < 0) === rtl ? -1 : 1));
    },
  };

  const Seg = ({ value, set, items }) => (
    <div className="gv-seg" role="group">
      {items.map(([v, name, face, ok]) => (
        <button key={v} type="button" aria-pressed={value === v} disabled={!ok} onClick={() => set(v)} aria-label={name} title={name}>
          {face}
        </button>
      ))}
    </div>
  );

  return (
    <div className={`gv${leaving ? ' is-leaving' : ''}`} ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}>
      <div className={`gv-side${listed ? ' is-open' : ''}`}>
        <div className="gv-list" id="gv-list">
          {Object.keys(groups).filter((g) => pages.some((p) => p.group === g)).map((g) => (
            <div key={g} role="group" aria-label={rtl ? groups[g].ar : groups[g].en}>
              <p>{rtl ? groups[g].ar : groups[g].en}</p>
              {pages.map((p, i) => p.group === g && (
                <button key={p.key} type="button" aria-current={i === at} onClick={() => go(i)}>{p.name}</button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="gv-main">
        <div className="gv-top">
          <p className="gv-name" aria-live="polite">{page.name}</p>
          <Seg value={cur.device} set={setDevice}
               items={[['desktop', t.desktop, <Icon key="d" name="layout" size={17} />, page.all.some((s) => s.device === 'desktop')], ['mobile', t.mobile, <Icon key="m" name="phone" size={17} />, page.all.some((s) => s.device === 'mobile')]]} />
          <Seg value={cur.locale} set={setLoc}
               items={[['ar', t.ar, 'ع', has(cur.device, 'ar')], ['en', t.en, 'EN', has(cur.device, 'en')]]} />
          <button type="button" className="gv-x" onClick={close} aria-label={t.close}><Icon name="x" size={19} /></button>
        </div>

        <div className="gv-stage" {...touch}>
          <div key={cur.file} className={`gv-win${cur.device === 'mobile' ? ' is-phone' : ''}`}>
            <div className="gv-bar"><i /><i /><i /><span className="lat">{cur.path}</span></div>
            <div className="gv-scroll" tabIndex={0} role="group" aria-label={page.name}>
              <div style={{ aspectRatio: `${cur.w} / ${cur.h}`, backgroundImage: loaded === cur.file ? undefined : `url(${src(cur.thumb)})` }}>
                <img src={src(cur.file)} alt={page.name} width={cur.w} height={cur.h} decoding="async"
                     className={loaded === cur.file ? 'is-in' : undefined}
                     ref={(el) => { if (el?.complete && el.naturalWidth && loaded !== cur.file) setLoaded(cur.file); }}
                     onLoad={() => setLoaded(cur.file)} />
              </div>
            </div>
          </div>
        </div>

        <div className="gv-foot">
          <button type="button" onClick={() => go(at - 1)}><Icon name={rtl ? 'chevronRight' : 'chevronLeft'} size={19} /><span>{t.prevScreen}</span></button>
          <span className="gv-count lat">{at + 1} / {n}</span>
          <button type="button" className="gv-more" aria-expanded={listed} aria-controls="gv-list" onClick={() => setListed((v) => !v)}>
            <Icon name={listed ? 'x' : 'layout'} size={17} />{t.allScreens}<span className="lat">{at + 1}/{n}</span>
          </button>
          <button type="button" onClick={() => go(at + 1)}><span>{t.nextScreen}</span><Icon name={rtl ? 'chevronLeft' : 'chevronRight'} size={19} /></button>
        </div>
      </div>
    </div>
  );
}
