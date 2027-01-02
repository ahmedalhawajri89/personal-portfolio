'use client';

import { useEffect, useRef, useState } from 'react';

/* How a project goes, shown on one small example: a bakery whose orders get
   lost. One sheet of paper turns from the client's message into the written
   scope, then into the app as it is built, tested and tried. Beside it, each
   step says what it needs from the client and what they receive.

   Wide screens hold one sheet still while the steps pass, and the step
   crossing the middle of the window sets `data-s`. Below 1024px every step is
   a card with its own finished sheet, in a row swiped sideways. */

const Tick = () => <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>;

function Sheet({ s, x, className = '' }) {
  return (
    <div className={`pj-art ${className}`} data-s={s} aria-hidden="true">
      <div className="pj-paper">
        <p className="pj-msg"><b>{x.client}</b>{x.message}</p>

        <div className="pj-doc">
          <p className="pj-doc-h">{x.scope}</p>
          {x.lines.map(([k, v]) => <p key={k}><span>{k}</span>{v}</p>)}
          <b className="pj-seal">{x.fixed}</b>
        </div>

        <div className="pj-app">
          <p className="pj-bar"><i /><i /><i /><span className="lat">bakery.example</span></p>
          <div className="pj-blocks">
            {x.blocks.map((b, k) => (
              <div key={b.h} className={`pj-bl pj-bl-${k + 1}`}>
                <p className="pj-bl-h">{b.h}</p>
                {b.rows.map((r, n) => <p key={r} className={`pj-row${k === 2 && n === 1 ? ' is-new' : ''}`}>{r}</p>)}
                {k === 1 ? <p className="pj-go"><span>{x.order}</span><span><Tick />{x.placed}</span></p> : null}
                <b className="pj-stage">{x.stage} <span className="lat">{k + 1}</span></b>
                <b className="pj-test"><Tick />{b.test}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="pj-reply"><b>{x.me}</b>{x.questions}</p>
      <svg className="pj-hand" viewBox="0 0 24 24"><path d="M5 2 L19 13 L12.5 14 L16 21 L13 22.4 L9.6 15.4 L5 19 Z" /></svg>
    </div>
  );
}

export default function Process({ steps, x, labels }) {
  const list = useRef(null);
  const [s, setS] = useState(0);

  useEffect(() => {
    // The step nearest the middle of the screen is the one being read. An
    // observer on that line could miss a step after a fast scroll.
    let raf = 0;
    const read = () => {
      raf = 0;
      if (!list.current) return;
      const m = innerHeight / 2;
      let best = 0, d = Infinity;
      list.current.querySelectorAll('.pj-step').forEach((el, k) => {
        const r = el.getBoundingClientRect();
        const x = Math.max(r.top - m, m - r.bottom, 0);
        if (x < d) { d = x; best = k; }
      });
      setS(best);
    };
    // Scroll-linked motion settles for up to a second after the last scroll
    // event, so the steps are read again once it has.
    let soon = 0, later = 0;
    const on = () => {
      raf ||= requestAnimationFrame(read);
      clearTimeout(soon); clearTimeout(later);
      soon = setTimeout(read, 250); later = setTimeout(read, 1000);
    };
    read();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    // The sections above can still change height once scrolling has stopped.
    const ro = new ResizeObserver(on);
    ro.observe(document.body);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); clearTimeout(soon); clearTimeout(later); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);

  return (
    <div className="pj">
      <div className="pj-hold">
        <Sheet s={s} x={x} />
        <p className="pj-note">{x.note}</p>
      </div>
      <ol className="pj-steps" ref={list} tabIndex={0} aria-label={labels.steps}>
        {steps.map((st, k) => (
          <li key={st.h} data-k={k} className={`pj-step${k === s ? ' is-on' : ''}`}>
            <Sheet s={k} x={x} className="pj-own" />
            <div className="pj-copy">
              <span className="pj-n lat" aria-hidden="true">{k + 1}</span>
              <h3>{st.h}</h3>
              <p className="pj-b">{st.b}</p>
              <dl>
                <div><dt>{labels.you}</dt><dd>{st.you}</dd></div>
                <div className="is-get"><dt>{labels.get}</dt><dd>{st.get}</dd></div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
