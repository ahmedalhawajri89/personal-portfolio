'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icons';

/* Six problems from real projects, each one drawn twice: as it went wrong and
   as it works now. A switch on every card turns the picture and the sentence
   together. The first time a card is properly in view it shows the problem for
   a moment and then turns to the solution by itself; once the reader has
   touched the switch it stays where they put it.

   The markup is the solved state with both sentences in it, so without script
   or with reduced motion nothing is missing. */

const Chair = () => <svg viewBox="0 0 150 124"><path d="M26 12 L56 80 H116 M46 56 H104 M56 80 L42 114 M116 80 L128 114" /></svg>;
const Table = () => <svg viewBox="0 0 150 124"><path d="M18 34 H132 M34 34 L28 110 M116 34 L122 110 M32 76 H118" /></svg>;
const Mark = ({ ok }) => (
  <svg className="pv-mark" viewBox="0 0 16 16"><path d={ok ? 'M3.5 8.5l3 3 6-7' : 'M4 4l8 8M12 4l-8 8'} /></svg>
);

/* The pictures. Each has every piece of both states; `.is-ok` on the card
   decides what shows. Words come from lib/i18n.js. */
const SCENES = {
  sofa: ({ w }) => (
    <div className="pv-sofa">
      {w.way.map((name, k) => (
        <div key={name} className={`pv-open${k === 1 ? ' is-tight' : ''}`}><i /><span>{name}<Mark ok={k !== 1} /></span></div>
      ))}
      <svg className="pv-couch" viewBox="0 0 150 70"><path d="M22 58 V14 Q22 5 31 5 H119 Q128 5 128 14 V58 Z M75 6 V42 M22 58 V67 M128 58 V67 M8 32 Q8 24 16 24 T24 32 V42 H126 V32 Q126 24 134 24 T142 32 V58 H8 Z" /></svg>
      <b className="pv-say pv-if-bad">{w.stuck}</b>
      <b className="pv-say pv-if-ok">{w.told}</b>
    </div>
  ),
  slot: ({ w }) => (
    <div className="pv-slot">
      {['10:00', '11:00', '12:00'].map((h) => <p key={h}><span className="lat">{h}</span></p>)}
      <b className="pv-bk pv-bk-1"><i className="lat">1</i>{w.first}</b>
      <b className="pv-bk pv-bk-2"><i className="lat">2</i>{w.second}<em className="pv-if-ok">{w.refused}</em></b>
    </div>
  ),
  order: ({ w }) => (
    <div className="pv-order">
      <p className="pv-sheet-h">{w.order}</p>
      <p className="pv-line"><i className="pv-pic"><Table /></i><span>{w.piece}</span><b className="lat">×1</b></p>
      <p className="pv-line pv-gone"><i className="pv-pic"><Chair /></i><span>{w.piece2}</span><b className="lat">×2</b></p>
      <b className="pv-tag">{w.retired}</b>
    </div>
  ),
  sign: ({ w }) => (
    <div className="pv-sign">
      <p className="pv-sheet-h">{w.payment}</p>
      <div><span>{w.recorded}</span><b className="pv-stamp is-a">{w.staffA}</b></div>
      <div><span>{w.approved}</span><b className="pv-stamp is-a pv-if-bad">{w.staffA}</b><b className="pv-stamp is-b pv-if-ok">{w.staffB}</b></div>
    </div>
  ),
  cost: ({ w }) => (
    <div className="pv-cost">
      <div className="pv-scr"><p className="pv-sheet-h">{w.screen}</p><p><span>{w.price}</span><b className="lat">$120</b></p><p><span>{w.cost}</span><b className="pv-dots">•••</b></p></div>
      <div className="pv-net"><p className="pv-sheet-h">{w.sent}</p><code dir="ltr">{'{'}<span className="pv-leak">  cost: 74,</span><span>  price: 120</span>{'}'}</code></div>
    </div>
  ),
  rows: ({ w }) => (
    <div className="pv-rows">
      <div>{Array.from({ length: 60 }, (_, k) => <i key={k} className={k < 6 ? 'is-hit' : ''} style={{ '--k': k }} />)}</div>
      <b className="pv-say pv-if-bad">{w.all}</b>
      <b className="pv-say pv-if-ok">{w.few}</b>
    </div>
  ),
};

function Card({ x, n, lang, project, labels, words }) {
  const box = useRef(null);
  const mine = useRef(false);
  const [ok, setOk] = useState(true);
  const c = x.card[lang];
  const Scene = SCENES[x.card.scene];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let t;
    setOk(false);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { clearTimeout(t); return; }
      t = setTimeout(() => { io.disconnect(); if (!mine.current) setOk(true); }, 1900 + (n % 2) * 700);
    }, { threshold: 0.7 });
    io.observe(box.current);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [n]);

  const pick = (v) => { mine.current = true; setOk(v); };

  return (
    <li ref={box} className={`pv${ok ? ' is-ok' : ''}`} style={{ '--p': project.hue }}>
      <div className="pv-top">
        <p className="pv-from"><i aria-hidden="true" />{project.name}</p>
        <div className="pv-sw" role="group" aria-label={c.h}>
          <button type="button" aria-pressed={!ok} onClick={() => pick(false)}>{labels.before}</button>
          <button type="button" aria-pressed={ok} onClick={() => pick(true)}>{labels.after}</button>
        </div>
      </div>
      <div className="pv-art" aria-hidden="true"><Scene w={words} /></div>
      <div className="pv-txt">
        <h3>{c.h}</h3>
        <div className="pv-say2">
          <p className="pv-if-bad"><span className="sr-only">{labels.before}: </span>{c.before}</p>
          <p className="pv-if-ok"><span className="sr-only">{labels.after}: </span>{c.after}</p>
        </div>
        <p className="pv-proof">
          <span className="pv-pass">{labels.passed}</span>
          <code className="lat">{x.file.replace('.php', '')}</code>
          <a href={project.repo} target="_blank" rel="noopener noreferrer">{labels.repo} <Icon name="external" size={13} /></a>
        </p>
      </div>
    </li>
  );
}

export default function Problems({ lang, tests, projects, labels, scenes }) {
  return (
    <ol className="pvs">
      {tests.map((x, n) => <Card key={x.file} x={x} n={n} lang={lang} project={projects[x.project]} labels={labels} words={scenes[x.card.scene]} />)}
    </ol>
  );
}
