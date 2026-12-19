/* The shape family: one material -- glossy orange and cream with a soft
   shadow -- and a meaning for each piece, so a shape on the page always says
   something about the work:

     tube    the data moving through a system, and what joins its parts
     key     the code itself
     sel     the interface: a cursor in a selection
     ast     the idea, the start
     ok      testing: checked before you see it
     layers  database, server, interface: the whole system
     bag, cal, chart, msg, doc   things the services and stages make

   <ShapeDefs /> is rendered once per page and holds every drawing as a
   symbol; <Shape name="ok" /> places one. They are decoration: hidden from
   assistive technology. Their motion lives in components/ShapeMotion.jsx. */

// The family drawn flat, the way the rest of the page is: ink outlines, a
// flat colour, and a printed shadow a few units down and across.
const O = '#FF5A1F';
const C = 'var(--card)';
const EDGE = { stroke: 'var(--ink)', strokeWidth: 4.5, strokeLinejoin: 'round' };
const LINE = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' };
function Flat({ d, fill }) {
  return (
    <>
      <path d={d} transform="translate(7 7)" style={{ fill: 'var(--ink)' }} />
      <path d={d} style={{ fill, ...EDGE }} />
    </>
  );
}

export function ShapeDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sx-o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB27A" /><stop offset=".5" stopColor="#FF5A14" /><stop offset="1" stopColor="#B83300" /></linearGradient>
        <linearGradient id="sx-oT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC59A" /><stop offset="1" stopColor="#FF7A33" /></linearGradient>
        <linearGradient id="sx-oS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E5500F" /><stop offset="1" stopColor="#A52E00" /></linearGradient>
        <linearGradient id="sx-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFDF8" /><stop offset="1" stopColor="#E4DCCB" /></linearGradient>
        <linearGradient id="sx-cS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8CFBD" /><stop offset="1" stopColor="#B9AE98" /></linearGradient>
        <linearGradient id="sx-tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB27A" /><stop offset=".45" stopColor="#FF6A1F" /><stop offset="1" stopColor="#C23A06" /></linearGradient>
        <filter id="sx-sh" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#000" floodOpacity=".42" /></filter>

        <symbol id="sx-tube" viewBox="0 0 160 160">
          <g filter="url(#sx-sh)">
            <path d="M16 118 C 40 140, 62 100, 80 80 S 120 30, 146 52" fill="none" stroke="url(#sx-tube)" strokeWidth="20" strokeLinecap="round" />
            <path d="M16 114 C 40 136, 62 96, 80 76 S 120 26, 146 48" fill="none" stroke="rgba(255,230,205,.55)" strokeWidth="4" strokeLinecap="round" />
            <g transform="translate(74 86) rotate(-50)"><rect x="-8" y="-15" width="16" height="30" rx="6" fill="#F4F0E8" /><rect x="-8" y="-15" width="5" height="30" rx="2.5" fill="#D9D1C2" /></g>
          </g>
        </symbol>
        <symbol id="sx-key" viewBox="0 0 160 160">
          <g transform="rotate(-8 80 80)">
            <Flat d="M28 34 h104 v86 h-104 z" fill={C} />
            <path d="M62 62 L48 76 L62 90 M98 62 L112 76 L98 90 M86 58 L74 94" style={LINE} />
          </g>
        </symbol>
        <symbol id="sx-sel" viewBox="0 0 160 160">
          <rect x="22" y="28" width="116" height="100" style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 3, strokeDasharray: '8 7' }} />
          <g style={{ fill: 'var(--ink)' }}><rect x="15" y="21" width="14" height="14" /><rect x="131" y="21" width="14" height="14" /><rect x="15" y="121" width="14" height="14" /><rect x="131" y="121" width="14" height="14" /></g>
          <Flat d="M58 50 L118 84 L90 90 L78 118 Z" fill={O} />
        </symbol>
        <symbol id="sx-ast" viewBox="0 0 160 160">
          <g transform="translate(80 80)">
            {[0, 60, -60].map((r) => <g key={r} transform={`rotate(${r})`}><Flat d="M-13 -54 h26 v108 h-26 z" fill={O} /></g>)}
          </g>
        </symbol>
        <symbol id="sx-ok" viewBox="0 0 160 160">
          <circle cx="86" cy="86" r="52" style={{ fill: 'var(--ink)' }} />
          <circle cx="80" cy="80" r="52" style={{ fill: O, ...EDGE }} />
          <path d="M57 81 L73 97 L104 64" style={{ ...LINE, stroke: '#fff', strokeWidth: 12 }} />
        </symbol>
        <symbol id="sx-layers" viewBox="0 0 160 160">
          {[[56, O], [28, C], [0, O]].map(([y, f]) => (
            <g key={y} transform={`translate(0 ${y})`}><Flat d="M80 30 L138 58 L80 86 L22 58 Z" fill={f} /></g>
          ))}
        </symbol>
        <symbol id="sx-bag" viewBox="0 0 160 160">
          <path d="M58 60 v-12 a22 22 0 0 1 44 0 v12" style={LINE} />
          <Flat d="M34 58 h92 l8 80 h-108 z" fill={O} />
          <rect x="56" y="76" width="10" height="10" style={{ fill: 'var(--ink)' }} /><rect x="94" y="76" width="10" height="10" style={{ fill: 'var(--ink)' }} />
        </symbol>
        <symbol id="sx-cal" viewBox="0 0 160 160">
          <Flat d="M26 36 h108 v100 h-108 z" fill={C} />
          <path d="M26 36 h108 v26 h-108 z" style={{ fill: O, ...EDGE }} />
          <path d="M54 22 v24 M106 22 v24" style={LINE} />
          <g style={{ fill: 'none', ...EDGE, strokeWidth: 3 }}><rect x="42" y="78" width="18" height="14" /><rect x="71" y="78" width="18" height="14" /><rect x="42" y="104" width="18" height="14" /><rect x="100" y="104" width="18" height="14" /></g>
          <g style={{ fill: O, ...EDGE, strokeWidth: 3 }}><rect x="100" y="78" width="18" height="14" /><rect x="71" y="104" width="18" height="14" /></g>
        </symbol>
        <symbol id="sx-chart" viewBox="0 0 160 160">
          <Flat d="M24 30 h112 v104 h-112 z" fill={C} />
          <g style={{ fill: O, ...EDGE, strokeWidth: 3 }}><rect x="42" y="90" width="16" height="30" /><rect x="66" y="74" width="16" height="46" /><rect x="90" y="82" width="16" height="38" /></g>
          <path d="M44 72 L72 56 L96 64 L120 42" style={LINE} />
        </symbol>
        <symbol id="sx-msg" viewBox="0 0 160 160">
          <Flat d="M24 38 h112 v66 h-62 l-26 22 v-22 h-24 z" fill={O} />
          <g style={{ fill: '#fff', ...EDGE, strokeWidth: 3 }}><rect x="50" y="64" width="12" height="12" /><rect x="74" y="64" width="12" height="12" /><rect x="98" y="64" width="12" height="12" /></g>
        </symbol>
        <symbol id="sx-doc" viewBox="0 0 160 160">
          <g transform="rotate(5 80 80)">
            <Flat d="M40 24 h58 l26 26 v96 h-84 z" fill={C} />
            <path d="M98 24 v26 h26" style={{ ...LINE, strokeWidth: 4 }} />
            <path d="M54 70 h52 M54 86 h40 M54 102 h48" style={{ ...LINE, strokeWidth: 5 }} />
            <path d="M54 118 h36 v14 h-36 z" style={{ fill: O, ...EDGE, strokeWidth: 3 }} />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function Shape({ name, className = '', spin = false }) {
  return (
    <span className={`sx${spin ? ' sx-spin' : ''} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 160" focusable="false"><use href={`#sx-${name}`} /></svg>
    </span>
  );
}

/* The opening of the work: the word set huge, with the family around it.
   One tube, drawn as one path, wraps the word: it rises behind the first
   letters, arcs over the top and comes down in front of the rest. The same
   path is drawn twice -- once behind the word, once in front of it with
   only its right part showing -- so it reads as a single piece passing
   round. Around it: the idea, the cursor in its selection, the key of code,
   sparks. Every piece sits in a placing group with a moving group inside,
   so motion never moves a piece off its place. */
const TUBE = 'M60 470 C 180 500, 260 380, 340 330 C 430 270, 450 150, 560 130 C 680 110, 730 220, 705 300 C 680 380, 760 470, 860 460 C 960 450, 1010 405, 1050 380';

function Tube() {
  return (
    <>
      <path className="wm-t" d={TUBE} fill="none" stroke="url(#sx-tube)" strokeWidth="30" strokeLinecap="round" pathLength="1" />
      <path className="wm-t" d={TUBE} transform="translate(0 -6)" fill="none" stroke="rgba(255,230,205,.5)" strokeWidth="6" strokeLinecap="round" pathLength="1" />
    </>
  );
}

export function WorkMark({ word }) {
  const spark = 'M0-22 C3-6 6-3 22 0 C6 3 3 6 0 22 C-3 6 -6 3 -22 0 C-6-3 -3-6 0-22Z';
  const at = (x, y, cls, children) => <g transform={`translate(${x} ${y})`}><g className={`wm-p ${cls}`}>{children}</g></g>;
  return (
    <div className="wm" aria-hidden="true">
      <svg className="wm-back" viewBox="0 0 1240 520" focusable="false">
        <g filter="url(#sx-sh)"><Tube /></g>
      </svg>
      <p className="wm-word"><span>{word}</span></p>
      <svg className="wm-front" viewBox="0 0 1240 520" focusable="false">
        <defs><clipPath id="wm-front"><rect x="610" y="0" width="630" height="520" /></clipPath></defs>
        <g filter="url(#sx-sh)">
          <g clipPath="url(#wm-front)"><Tube /></g>
          {/* This ring sits where the tube passes from behind the word to in
              front of it, so the join is never seen. */}
          {at(610, 129, 'wm-ring', <g transform="rotate(9)"><rect x="-13" y="-23" width="26" height="46" rx="8" fill="#F4F0E8" /><rect x="-13" y="-23" width="8" height="46" rx="4" fill="#D9D1C2" /></g>)}
          {at(862, 460, 'wm-ring', <><rect x="-13" y="-22" width="26" height="44" rx="8" fill="#F4F0E8" /><rect x="-13" y="-22" width="8" height="44" rx="4" fill="#D9D1C2" /></>)}
        </g>
        {/* The tip of the tube while it is being drawn: a bright head that
            runs from where the tube starts to where it ends. */}
        <g className="wm-head" style={{ opacity: 0 }}>
          <circle r="26" fill="#FF8A45" opacity=".28" />
          <circle r="15" fill="#FFE1CC" />
        </g>
        {at(820, 80, 'wm-ast', <use href="#sx-ast" x="-60" y="-60" width="120" height="120" />)}
        {at(1110, 120, 'wm-sel', <use href="#sx-sel" x="-75" y="-75" width="150" height="150" />)}
        {at(1000, 450, 'wm-key', <use href="#sx-key" x="-70" y="-70" width="140" height="140" />)}
        <g fill="#FF6A1F">
          {at(140, 110, 'wm-spk', <path d={spark} />)}
          {at(1190, 320, 'wm-spk', <path d={spark} transform="scale(.8)" />)}
          {at(620, 490, 'wm-spk', <path d={spark} transform="scale(.6)" />)}
          {at(420, 50, 'wm-spk', <path d={spark} transform="scale(.55)" />)}
        </g>
      </svg>
    </div>
  );
}
