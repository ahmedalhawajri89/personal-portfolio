'use client';

import { useState } from 'react';

/* The tools as a case of keys. Each group of the work stands as a column:
   its name and what it covers on top, then one key per tool. On each key, a
   row of five squares, one per project in its colour, filled where the
   project really uses the tool, and the count beside it. Pointing at a project
   in the legend leaves lit only the keys that project was built with; pointing
   at a key leaves lit only the projects that use it. The keyboard does the
   same on focus. A tool offered but not in a project yet is a dashed key that
   says so, with no squares to count. */
export default function ToolMap({ projects, groups, label, notUsed, onRequest }) {
  const [col, setCol] = useState(-1);
  const [key, setKey] = useState(null);
  const off = () => { setCol(-1); setKey(null); };
  const usedBy = (tl) => projects.filter((_, k) => tl.used[k]).map((p) => p.name).join(', ');

  return (
    <div className={`tk${col >= 0 || key ? ' is-focus' : ''}`} onMouseLeave={off}>
      <ul className="tk-legend" aria-label={label}>
        {projects.map((p, n) => {
          const lit = col === n || (key && key.used[n]);
          return (
            <li key={p.slug}>
              <a href={p.href} className={`tk-p${lit ? ' is-lit' : ''}`} style={{ '--p': p.hue }}
                 onMouseEnter={() => { setKey(null); setCol(n); }} onFocus={() => { setKey(null); setCol(n); }} onBlur={off}>
                <i aria-hidden="true" />{p.name}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="tk-cols">
        {groups.map((g) => (
          <section key={g.key} className="tk-g" style={{ '--c': g.hue }}>
            <header className="tk-gh">
              <h3><span>{g.h}</span></h3>
              <p>{g.b}</p>
            </header>
            <ul className="tk-keys">
              {g.tools.map((tl) => {
                const n = tl.used.filter(Boolean).length;
                const lit = key === tl || (col >= 0 && tl.used[col]);
                return (
                  <li key={tl.label}>
                    <div className={`tk-key${lit ? ' is-lit' : ''}`} tabIndex={0}
                         onMouseEnter={() => { setCol(-1); setKey(tl); }} onFocus={() => { setCol(-1); setKey(tl); }} onBlur={off}>
                      <b className="tk-name lat">{tl.label}</b>
                      <span className="tk-use" aria-hidden="true">
                        {tl.used.map((u, k) => <i key={projects[k].slug} className={u ? 'on' : ''} style={{ '--p': projects[k].hue }} />)}
                        <small className="lat">{n}/{projects.length}</small>
                      </span>
                      <span className="sr-only">{n ? usedBy(tl) : notUsed}</span>
                    </div>
                  </li>
                );
              })}
              {g.extra?.map((name) => (
                <li key={name}>
                  <div className="tk-key tk-ask">
                    <b className="tk-name lat">{name}</b>
                    <span className="tk-use">{onRequest}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
