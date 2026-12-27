'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icons';

/* Behind the screen, told as one small story: two customers buy the last chair
   in the same second. The whole system is on one board the entire time -- the
   two screens, the server between them and the table that holds the stock --
   and each step moves only what that step is about: the two orders set off,
   are checked at the server, one takes the row while the other waits, both
   screens hear back, and the tests that keep it so are laid on top.

   `data-s` on the root is the step, and the stylesheet does the rest: every
   piece has a place and a look per step and travels between them (.oc-* in
   globals.css). From 1024px the board holds still and the scroll picks the
   step; below that the reader does, with the steps and the next button. The
   words of all five steps are in the page for a reader without either. */
const pad = (n) => String(n).padStart(2, '0');
const WIDE = '(min-width: 1024px)';

const Chair = () => (
  <svg className="oc-chair" viewBox="0 0 150 124"><path d="M26 12 L56 80 H116 M46 56 H104 M56 80 L42 114 M116 80 L128 114" /></svg>
);

function Buyer({ id, ui, won }) {
  return (
    <div className={`oc-buyer oc-buyer-${id}`}>
      <p className="oc-bar"><i /><i /><i /><span>{won ? ui.first : ui.second}</span></p>
      <div className="oc-shop">
        <Chair />
        <p><b>{ui.item}</b><span>{ui.left}</span></p>
        <span className="oc-buy">{ui.buy}</span>
      </div>
      <div className="oc-reply">
        <span className="oc-face"><Icon name={won ? 'check' : 'x'} size={18} /></span>
        <p><b>{won ? ui.won : ui.lost}</b><span>{won ? ui.wonB : ui.lostB}</span></p>
      </div>
    </div>
  );
}

export default function BehindScreen({ steps, ui, tests, jumpLabel }) {
  const root = useRef(null);
  const [s, setS] = useState(0);
  const last = steps.length - 1;

  // On a wide screen the step is how far the section has been scrolled.
  useEffect(() => {
    const mq = matchMedia(WIDE);
    let raf = 0;
    const read = () => {
      raf = 0;
      if (!mq.matches || !root.current) return;
      const r = root.current.getBoundingClientRect();
      const p = -r.top / Math.max(1, r.height - innerHeight);
      setS(Math.max(0, Math.min(last, Math.floor(p * steps.length))));
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [last, steps.length]);

  const go = (k) => {
    if (!matchMedia(WIDE).matches) { setS(k); return; }
    const r = root.current.getBoundingClientRect();
    const y = scrollY + r.top + ((k + 0.5) / steps.length) * (r.height - innerHeight);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.9 });
    else scrollTo({ top: y });
  };

  return (
    <div className="oc" ref={root} data-s={s}>
      <div className="oc-stage wrap">
        <ol className="oc-say">
          {steps.map((x, k) => (
            <li key={x.tab} className={k === s ? 'is-on' : k < s ? 'is-past' : ''}>
              <h3><span>{x.h}</span></h3>
              <p>{x.b}</p>
            </li>
          ))}
        </ol>

        <div className="oc-board" aria-hidden="true">
          <i className="oc-wire oc-wire-a" /><i className="oc-wire oc-wire-b" /><i className="oc-wire oc-wire-c" />

          <Buyer id="a" ui={ui} won />
          <Buyer id="b" ui={ui} />

          <div className="oc-gate"><span>{ui.server}</span></div>
          <ul className="oc-checks">
            {ui.checks.map((c) => <li key={c}><Icon name="check" size={12} />{c}</li>)}
          </ul>

          <div className="oc-db">
            <p className="oc-bar"><i /><i /><i /><span>{ui.db}</span></p>
            <div className="oc-row oc-th"><span>{ui.piece}</span><span>{ui.stock}</span></div>
            {ui.rows.map(([name, n], k) => (
              <div key={name} className={`oc-row${k === 1 ? ' oc-hit' : ''}`}>
                <span>{name}</span>
                {k === 1 ? <b className="oc-n"><i>1</i><i>0</i></b> : <b>{n}</b>}
              </div>
            ))}
            <p className="oc-lock">
              <svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="1.5" /><path d="M8 10 V7 a4 4 0 0 1 8 0 v3" /></svg>
              {ui.locked}
            </p>
          </div>

          <span className="oc-tk oc-tk-c">403<em>{ui.denied}</em></span>
          <span className="oc-tk oc-tk-a">1</span>
          <span className="oc-tk oc-tk-b">2<em>{ui.waits}</em></span>

          <div className="oc-tests">
            <p className="oc-cmd lat">$ php artisan test</p>
            <ul>
              {tests.map((x) => (
                <li key={x.file}>
                  <span className="oc-pass lat">PASS</span>
                  <p>{x.rule}<span className="lat">{x.at}</span></p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav className="oc-nav" aria-label={jumpLabel}>
          <ol>
            {steps.map((x, k) => (
              <li key={x.tab}>
                <button type="button" onClick={() => go(k)} aria-current={k === s ? 'step' : undefined} className={k < s ? 'is-past' : ''}>
                  <span className="lat">{pad(k + 1)}</span>{x.tab}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="oc-next" onClick={() => go(s === last ? 0 : s + 1)}>{s === last ? ui.again : ui.next}</button>
        </nav>
      </div>
    </div>
  );
}
