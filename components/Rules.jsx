'use client';

import { useState } from 'react';

/* The six rules, each with a small working example the reader can push on:
   turn the page round, order more than the stock, break a price, move the
   year, cancel a payment, grow the table. Nothing moves until it is asked
   to, and each result is announced. */

function Pick({ label, options, value, onPick }) {
  return (
    <div className="rk-pick" role="group" aria-label={label}>
      {options.map((o, k) => (
        <button key={o} type="button" aria-pressed={value === k} onClick={() => onPick(k)}>{o}</button>
      ))}
    </div>
  );
}

function Page({ w, lang }) {
  const [k, set] = useState(lang === 'ar' ? 0 : 1);
  const p = w.pages[k];
  return (
    <>
      <div className="rk-art">
        <div className="rk-page" key={k} dir={k ? 'ltr' : 'rtl'} lang={k ? 'en' : 'ar'} aria-live="polite">
          <p className="rk-bar"><b>{p.shop}</b><i /><i /></p>
          <div className="rk-prod">
            <span className="rk-pic" aria-hidden="true" />
            <div><p>{p.item}</p><p className="rk-big" dir="ltr">$120</p><span className="rk-buy">{p.buy}</span></div>
          </div>
        </div>
      </div>
      <Pick label={w.ask} options={['العربية', 'English']} value={k} onPick={set} />
    </>
  );
}

function Doors({ w }) {
  const [k, set] = useState(-1);
  return (
    <>
      <div className={`rk-art rk-doors${k < 0 ? '' : ' is-sent'}`} style={{ '--k': Math.max(k, 0) }}>
        <div className="rk-from" aria-hidden="true">{w.doors.map((d, n) => <span key={d} className={n === k ? 'is-on' : ''}><i />{d}</span>)}</div>
        <div className="rk-db">
          <p>{w.db}</p>
          <p className="rk-big">{w.left}</p>
          <p className="rk-out" role="status">{k < 0 ? w.wait : <b key={k} className="rk-stamp is-no">{w.no}</b>}</p>
        </div>
      </div>
      <p className="rk-ask">{w.ask}</p>
      <Pick label={w.ask} options={w.doors} value={k} onPick={set} />
    </>
  );
}

function Check({ w }) {
  const [bad, set] = useState(false);
  return (
    <>
      <div className="rk-art">
        <div className={`rk-list${bad ? ' is-bad' : ''}`}>
          <p className="rk-code"><span>{w.discount}</span><b dir="ltr" className="lat">{bad ? '50%' : '10%'}</b></p>
          {w.tests.map((x, n) => {
            const no = bad && n === 0;
            return <p key={x}><i className={no ? 'is-no' : 'is-ok'}>{no ? w.fail : w.pass}</i>{x}</p>;
          })}
          <p className="rk-sum" role="status">{bad ? w.stop : w.go}</p>
        </div>
      </div>
      <button type="button" className="rk-btn" onClick={() => set(!bad)}>{bad ? w.undo : w.act}</button>
    </>
  );
}

function Age({ w }) {
  const [y, set] = useState(2026);
  return (
    <>
      <div className="rk-art rk-two">
        <div><p>{w.stored}</p><p className="rk-big lat" dir="ltr">2018-01-01</p><p className="rk-note">{w.same}</p></div>
        <div className="is-hue"><p>{w.age} <span className="lat">{y}</span></p><output htmlFor="rk-year" className="rk-huge lat">{y - 2018}</output></div>
      </div>
      <label className="rk-range"><span>{w.ask}</span><b className="lat">{y}</b>
        <input id="rk-year" type="range" min="2026" max="2036" value={y} onChange={(e) => set(+e.target.value)} style={{ '--at': `${(y - 2026) * 10}%` }} />
      </label>
    </>
  );
}

function Ledger({ w }) {
  const [off, set] = useState(false);
  return (
    <>
      <div className="rk-art">
        <div className="rk-list rk-led" aria-live="polite">
          <p><span>{w.pay}</span><b className="lat" dir="ltr">+$50</b></p>
          {off ? <p className="rk-new"><span>{w.rev}</span><b className="lat" dir="ltr">−$50</b></p> : <p className="rk-empty" aria-hidden="true" />}
          <p className="rk-sum"><span>{w.total}</span><b className="lat" dir="ltr">{off ? '$0' : '$50'}</b></p>
        </div>
      </div>
      <button type="button" className="rk-btn" onClick={() => set(!off)}>{off ? w.undo : w.act}</button>
    </>
  );
}

const SIZES = ['500', '5,000', '50,000'];
function Rows({ w }) {
  const [k, set] = useState(0);
  return (
    <>
      <div className="rk-art rk-two rk-grow" data-k={k}>
        <div><p>{w.table}</p><p className="rk-big lat">{SIZES[k]}</p><span className="rk-pile" aria-hidden="true">{Array.from({ length: 14 }, (_, n) => <i key={n} className={n < [2, 6, 14][k] ? 'is-in' : ''} />)}</span></div>
        <div className="is-hue"><p>{w.page}</p><p className="rk-huge lat">20</p><p className="rk-note">{w.time}</p></div>
      </div>
      <p className="rk-ask">{w.ask}</p>
      <Pick label={w.ask} options={SIZES} value={k} onPick={set} />
    </>
  );
}

const PLAY = [Page, Doors, Check, Age, Ledger, Rows];
const HUES = ['api', 'sec', 'test', 'db', 'ui', 'api'];

export default function Rules({ lang, rules, play, origins, fromLabel }) {
  return (
    <ul className="rks">
      {rules.map((r, k) => {
        const Play = PLAY[k];
        return (
          <li key={r.h} className="rk" style={{ '--c': `var(--h-${HUES[k]})` }}>
            <div className="rk-txt">
              <h3>{r.h}</h3>
              <p>{r.b}</p>
              <p className="rk-src"><span>{fromLabel}</span>{origins[k].map((o) => <a key={o.href} href={o.href}><i aria-hidden="true" style={{ background: o.hue }} />{o.name}</a>)}</p>
            </div>
            <div className="rk-play"><Play w={play[k]} lang={lang} /></div>
          </li>
        );
      })}
    </ul>
  );
}
