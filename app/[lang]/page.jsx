import { LANGS, T } from '../../lib/i18n';
import { PROJECTS, PROFILE } from '../../content/projects';
import { SERVICES, CAPABILITIES, PROCESS, TIMELINE, TESTIMONIALS, HERO_TESTS } from '../../content/site';
import { shotsOf, pagesOf, shotOf, src as shotSrc } from '../../lib/shots';
import { Nav, Dock, Footer, Reveal, ScrollProgress, SmoothScroll, ContactForm, BackToTop, TimelineScroll, Logo } from '../../components/Chrome';
import Motion from '../../components/Motion';
import Intro from '../../components/Intro';
import Hero from '../../components/Hero';
import WorkMotion from '../../components/WorkMotion';
import Together from '../../components/Together';
import BrandIcon from '../../components/BrandIcon';
import { ShapeDefs, Shape } from '../../components/Shapes';
import BigHead from '../../components/BigHead';
import ShapeMotion from '../../components/ShapeMotion';
import ProjectShot from '../../components/ProjectShot';
import BehindScreen from '../../components/BehindScreen';
import RuleStack from '../../components/RuleStack';
import Problems from '../../components/Problems';
import AlsoSentence from '../../components/AlsoSentence';
import ToolMap from '../../components/ToolMap';
import Scenes from '../../components/Scenes';
import Pointer from '../../components/Pointer';
import Curtain from '../../components/Curtain';
import { BRIEFS } from '../../content/briefs';
import Icon from '../../components/Icons';
import { HUE, LIGHT } from '../../lib/hues';
import { curtainRoutes } from '../../lib/routes';
import { CvButton } from '../../components/CvPanel';
import Fold from '../../components/Fold';

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

// Services and tool groups take the project hues (lib/hues.js) by meaning.
const SV_HUE = { shop: 'var(--h-sec)', book: 'var(--h-ui)', dash: 'var(--h-api)', api: 'var(--h-db)', figma: 'var(--accent)', tests: 'var(--h-test)', diff: 'var(--ink-2)', ai: 'var(--h-api)' };
const CAP_HUE = { backend: 'var(--h-db)', frontend: 'var(--h-ui)', ui: 'var(--h-sec)', testing: 'var(--h-test)', ai: 'var(--h-api)' };

/* A small moving mark for each service, drawn in its colour: what the
   service makes, in a gesture. They loop only while on screen
   (data-m="live" sets .is-live) and stand still for reduced motion. */
function Glyph({ kind }) {
  const g = {
    shop: (<><path d="M22 36 H74 L69 78 H27 Z" /><path d="M36 36 V30 a12 12 0 0 1 24 0 V36" /><rect className="g-drop" x="42" y="12" width="12" height="12" rx="3" /></>),
    book: (<><rect x="16" y="20" width="64" height="58" rx="8" /><path d="M16 36 H80 M32 14 V26 M64 14 V26" /><rect className="g-blink" x="44" y="48" width="14" height="10" rx="2" /><path d="M26 53 h10 M66 53 h6 M26 67 h10 M44 67 h14" /></>),
    dash: (<><path d="M16 80 H80" />{[0, 1, 2, 3].map((k) => <rect key={k} className="g-bar" x={22 + k * 15} y="28" width="9" height="50" rx="2" style={{ '--d': `${k * 0.15}s` }} />)}</>),
    api: (<><path d="M30 22 c-10 0 -10 8 -10 14 s-4 12 -8 12 c4 0 8 6 8 12 s0 14 10 14" /><path d="M66 22 c10 0 10 8 10 14 s4 12 8 12 c-4 0 -8 6 -8 12 s0 14 -10 14" /><circle className="g-move" cx="36" cy="48" r="5" /></>),
    figma: (<><path d="M18 28 V18 H28 M68 18 H78 V28 M78 68 V78 H68 M28 78 H18 V68" /><path className="g-draw" d="M28 64 C 40 30, 56 30, 68 52" pathLength="1" /></>),
    tests: (<>{[0, 1, 2].map((k) => (<g key={k}><path d={`M20 ${28 + k * 20} h36`} /><path className="g-pop" d={`M64 ${28 + k * 20} l4 4 l8 -8`} style={{ '--d': `${k * 0.35}s` }} /></g>))}</>),
    diff: (<><path className="g-swap g-out" d="M22 36 H74" /><path className="g-swap g-in" d="M22 60 H74" /><path d="M14 36 h4 M14 60 h2 M16 58 v4" /></>),
  }[kind];
  return <svg className="glyph" viewBox="0 0 96 96" aria-hidden="true">{g}</svg>;
}

// The heading's last word carries the marker stroke (.mk-w).
const marked = (h) => {
  const i = h.trimEnd().lastIndexOf(' ');
  return i < 0 ? <span className="mk-w">{h}</span> : <>{h.slice(0, i + 1)}<span className="mk-w">{h.slice(i + 1)}</span></>;
};

/* Each section opens the same way: a label in the section's colour, then
   the heading set large with its lines rising out from behind a mask
   (data-m="lines"), then the lede. */
function SectionHead({ eyebrow, h, lede, center, hue }) {
  return (
    <header className={`sec-head mb-14 ${center ? 'mx-auto max-w-[62ch] text-center' : 'max-w-[62ch]'}`} style={hue ? { '--c': hue } : undefined}>
      <span className="sec-rule" data-m="rule" aria-hidden="true" />
      <p className="sec-label mask-rise">{eyebrow}</p>
      <h2 className="sec-h mt-4" data-m="lines">{marked(h)}</h2>
      {lede && <p className="sec-lede mask-rise d2">{lede}</p>}
    </header>
  );
}

// Each service drawn as a piece of the shape family (components/Shapes.jsx).
const SV_SHAPE = { shop: 'bag', book: 'cal', dash: 'chart', api: 'layers', figma: 'sel', tests: 'ok', ai: 'ast', diff: 'key' };

export default async function Home({ params }) {
  const { lang } = await params;
  const t = T[lang];
  const ar = lang === 'ar';
  const arrow = ar ? 'arrowLeft' : 'arrowRight';
  // The one big word each section opens with (components/BigHead.jsx).
  const BIG = ar
    ? { work: 'أعمالي', services: 'خدماتي', problems: 'مشكلات', proof: 'من الداخل', rules: 'قواعدي', skills: 'أدواتي', process: 'طريقتي', about: 'من أنا', together: 'الاتفاق', contact: 'تواصل' }
    : { work: 'Portfolio', services: 'Services', problems: 'Problems', proof: 'Inside', rules: 'Rules', skills: 'Toolkit', process: 'Process', about: 'About Me', together: 'Terms', contact: 'Contact' };
  const live = PROJECTS.filter((p) => shotsOf(p.shots).shots.length > 0);
  const totalPages = live.reduce((n, p) => n + pagesOf(p.shots), 0);
  // The hero's picture: one real dashboard in a browser window, one real
  // admin on a phone, and the facts that hold them up.
  const host = (u) => { try { return new URL(u).host; } catch { return ''; } };
  const byslug = (sl) => live.find((p) => p.slug === sl);
  const heroScreen = (() => {
    const p = byslug('baydar'); const sh = p && shotOf(p.shots, 'dashboard', lang);
    return sh && { src: shotSrc(p.shots, sh.thumb || sh.file), url: host(p.demo) + (sh.path || '') };
  })();
  const heroPhone = (() => {
    const p = byslug('diwan'); if (!p) return null;
    const all = shotsOf(p.shots).shots.filter((x) => x.key === 'adm-dash' && x.device !== 'desktop');
    const sh = all.find((x) => x.locale === lang) || all[0];
    return sh && { src: shotSrc(p.shots, sh.thumb || sh.file) };
  })();
  const allTests = live.reduce((n, p) => n + (BRIEFS[p.slug]?.tests || 0), 0);
  // A tool matches a project's stack on its leading word, so `Vue 3` finds
  // `Vue 3.5` and `Tailwind CSS` finds `Tailwind 4`. Used by the tools.
  const head = (x) => x.toLowerCase().split(/[\s.]/)[0];

  // Words used inside the rule scenes. Code identifiers stay in English.
  const V = ar
    ? { stored: 'مُخزَّن', derived: 'مُشتقّ', approved: 'مُعتمَد', reversal: 'قيد مضاد', rows: 'عدد السجلات', query: 'زمن الاستعلام', server: 'من جهة الخادم' }
    : { stored: 'stored', derived: 'derived', approved: 'approved', reversal: 'counter-entry', rows: 'rows', query: 'query time', server: 'server-side' };
  // Where each rule came from: the projects it was learned in.
  const ORIGINS = [
    ['diwan', 'booking', 'takharruj', 'lamma', 'baydar'],
    ['diwan', 'booking'],
    ['diwan', 'booking', 'takharruj'],
    ['lamma', 'booking'],
    ['diwan', 'lamma'],
    ['takharruj', 'lamma'],
  ].map((slugs) => slugs.map((sl) => PROJECTS.find((x) => x.slug === sl)).filter(Boolean)
    .map((pr) => ({ name: pr[lang].name, href: `/${lang}/work/${pr.slug}/`, hue: HUE[pr.slug] })));

  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Reveal />
      <TimelineScroll />
      <Motion />
      <Nav lang={lang} path="/" home />
      <Intro name={PROFILE.name[lang]} role={t.about.role} word={t.intro.keys} line={t.intro.line} rtl={ar} />
      <Curtain routes={curtainRoutes(lang)} here={`/${lang}/`} />
      <Pointer label={t.work.view} />
      <Scenes chapters={[
        { id: 'work', name: t.work.eyebrow, hue: LIGHT.accent },
        { id: 'services', name: t.services.eyebrow, hue: LIGHT.ui },
        { id: 'problems', name: t.problems.eyebrow, hue: LIGHT.test },
        { id: 'proof', name: t.proof.eyebrow, hue: LIGHT.test },
        { id: 'rules', name: t.rules.eyebrow, hue: LIGHT.api },
        { id: 'skills', name: t.skills.eyebrow, hue: LIGHT.db },
        { id: 'process', name: t.process.eyebrow, hue: LIGHT.accent },
        { id: 'about', name: t.about.eyebrow, hue: LIGHT.sec },
        { id: 'together', name: t.together.eyebrow, hue: LIGHT.accent },
        { id: 'contact', name: t.contact.eyebrow, hue: LIGHT.accent },
      ]} />

      {/* Every section a reader came for, under one landmark, so a
          screen reader can jump past the bar and the rail in one move. */}
      <main id="main">
        <ShapeDefs />
        {/* ---------------------------------------------------------- hero */}
        {/* Person first: who he is, what and where from, and his work as it
            is beside it (components/Hero.jsx). */}
        <section id="home" className="wrap hero relative scroll-mt-24">
          <Hero
            rtl={ar}
            who={t.hero.who}
            line1={t.hero.h1}
            pre={t.hero.pre}
            mark={t.hero.mark}
            lede={t.hero.lede}
            cta1={t.hero.cta1}
            cta2={t.hero.cta2}
            scroll={t.hero.scroll}
            screen={heroScreen}
            phone={heroPhone}
            chips={[
              { k: 'tests', ic: '✓', b: allTests.toLocaleString('en-US'), t: t.hero.tests },
              { k: 'lang', ic: ar ? 'En' : 'ع', b: t.hero.langA, t: t.hero.langB },
              { k: 'stack', ic: 'L', b: 'Laravel 12', t: '· Vue 3 · MySQL' },
            ]}
          >
            <CvButton lang={lang} variant="quiet" />
          </Hero>
        </section>

        {/* ----------------------------------------------------------- why */}
        {/* Why him, in one paragraph, read at reading speed: the words
            light up as the reader scrolls through them. */}
        <section id="why" className="wrap why">
          <p className="sec-label" style={{ '--c': 'var(--accent)' }}>{t.why.eyebrow}</p>
          <p className="why-text" data-m="read">{t.why.text}</p>
        </section>

        {/* ---------------------------------------------------------- work */}
        {/* The five projects, one row each: the project's own cover -- its
            idea as a small scene in its colour, playing while on screen
            (components/ProjectShot.jsx) -- beside the question it answered and the
            answer. The screenshots are the case study's proof. Diwan opens
            the list because its idea is the one a client grasps in a line. */}
        <section id="work" className="wrap scroll-mt-24 pt-28 sm:pt-36">
          <BigHead word={BIG.work} rtl={ar}><SectionHead eyebrow={t.work.eyebrow} h={t.work.h} lede={t.work.lede} hue="var(--accent)" /></BigHead>
          <ol className="pc-list">
            {live.map((p, i) => {
              const c = p[lang];
              const b = BRIEFS[p.slug]?.[lang];
              const href = `/${lang}/work/${p.slug}/`;
              return (
                <li key={p.slug} className="pc" style={{ '--c': HUE[p.slug], '--i': i }}>
                  <article className="pc-card">
                    {/* The file's tab: where it is in the pile, where it lives, when, and what it is. */}
                    <header className="pc-tab">
                      <span className="pc-idx lat">{String(i + 1).padStart(2, '0')}<small>/{String(live.length).padStart(2, '0')}</small></span>
                      {p.demo && <span className="pc-host lat">{host(p.demo)}</span>}
                      <span className="pc-yr lat">{p.year}</span>
                      <span className="pc-status">{t.work.status[p.status]}</span>
                    </header>
                    <div className="pc-body">
                      <div className="pc-copy">
                        <h3 className="pc-name"><a href={href}><span>{c.name}</span></a></h3>
                        <p className="pc-kind">{c.kind}</p>
                        <p className="pc-say" data-m="lines">{b?.hook || c.tagline}</p>
                        <p className="pc-q"><b>{t.work.problem}</b>{b?.problem || c.summary}</p>
                        <ul className="pc-stack">{p.stack.slice(0, 4).map((x) => <li key={x} className="lat">{x}</li>)}</ul>
                        <div className="pc-acts">
                          <a href={href} className="pill" data-magnetic>{t.work.open} <Icon name={arrow} size={15} /></a>
                          {p.demo && <a href={p.demoLang ? `${p.demo}?lang=${lang}` : p.demo} className="pc-demo" target="_blank" rel="noopener noreferrer">{t.work.demo} <Icon name="external" size={14} /></a>}
                        </div>
                      </div>
                      <a href={href} className="pc-cover" data-cursor="view" tabIndex={-1} aria-hidden="true">
                        <ProjectShot p={p} lang={lang} label={`${c.name}: ${c.kind}`} />
                      </a>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ------------------------------------------------------ services */}
        {/* Named the way a client names the thing they need, each with a
            small moving mark of what it makes and the project that already
            does it. A service with a case study behind it is a claim
            somebody can check. */}
        <section id="services" className="wrap scroll-mt-24 pt-28 sm:pt-36">
          <BigHead word={BIG.services} rtl={ar}><SectionHead eyebrow={t.services.eyebrow} h={t.services.h} lede={t.services.lede} hue="var(--h-ui)" /></BigHead>
          <ul className="sv-list">
            {SERVICES.filter((sv) => sv.tier === 'core').map((sv) => {
              const pr = PROJECTS.find((x) => x.slug === sv.proof);
              return (
                <li key={sv.en.h} className="sv" style={{ '--c': SV_HUE[sv.visual] || 'var(--accent)' }}>
                  <div className="sv-mark">{SV_SHAPE[sv.visual] ? <Shape name={SV_SHAPE[sv.visual]} /> : <Glyph kind={sv.visual} />}</div>
                  <div className="sv-copy">
                    <h3 className="sv-label">{sv[lang].h}</h3>
                    <p className="sv-say" data-m="lines">{sv[lang].b}</p>
                    <dl className="sv-facts">
                      <div><dt>{t.services.for}</dt><dd>{sv.for[lang]}</dd></div>
                      <div><dt>{t.services.get}</dt><dd>{sv.get[lang]}</dd></div>
                    </dl>
                    {pr ? (
                      <a href={`/${lang}/work/${pr.slug}/`} className="pill" style={{ '--c': HUE[pr.slug] }}>
                        <i className="pill-dot" aria-hidden="true" />{t.services.proof} {pr[lang].name} <Icon name={arrow} size={14} />
                      </a>
                    ) : sv.note ? (
                      <p className="sv-note"><span>{t.services.note}</span> <span className="lat">{sv.note}</span></p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
          <h3 className="sr-only">{t.services.more}</h3>
          <AlsoSentence
            lead={t.services.alsoLead} and={t.services.alsoAnd} arrow={arrow} rtl={ar}
            items={SERVICES.filter((sv) => sv.tier !== 'core').map((sv) => {
              const pr = PROJECTS.find((x) => x.slug === sv.proof);
              return {
                key: sv.visual, shape: SV_SHAPE[sv.visual], phrase: sv[lang].phrase || sv[lang].h, b: sv[lang].b, hue: SV_HUE[sv.visual] || 'var(--accent)',
                proof: pr ? { href: `/${lang}/work/${pr.slug}/`, label: `${t.services.proof} ${pr[lang].name}`, hue: HUE[pr.slug] } : null,
                note: !pr && sv.note ? { label: t.services.note, text: sv.note } : null,
              };
            })}
          />
        </section>

        {/* ------------------------------------------------------ problems */}
        {/* What this work actually taught: real situations from the projects,
            each with the decision taken and the test that keeps it solved. */}
        <section id="problems" className="wrap scroll-mt-24 pt-28 sm:pt-36">
          <BigHead word={BIG.problems} rtl={ar} />
          <Problems
            lang={lang}
            tests={HERO_TESTS}
            projects={Object.fromEntries(PROJECTS.map((pr) => [pr.slug, { name: pr[lang].name, repo: pr.repo, hue: HUE[pr.slug] }]))}
            labels={{ solved: t.problems.solved, passed: t.proof.passed, decision: t.problems.decision, repo: t.proof.repo }}
          >
            <SectionHead eyebrow={t.problems.eyebrow} h={t.problems.h} lede={t.problems.lede} hue="var(--h-test)" />
          </Problems>
        </section>

        {/* --------------------------------------------------- behind the screen */}
        {/* One order, seen from further and further in: a window whose screen
            lifts away layer by layer (components/BehindScreen.jsx). */}
        <section id="proof" className="scroll-mt-24 pt-28 sm:pt-36">
          <div className="wrap bs-head">
            <BigHead word={BIG.proof} rtl={ar}><SectionHead eyebrow={t.proof.eyebrow} h={t.proof.h} lede={t.proof.lede} hue="var(--h-test)" /></BigHead>
          </div>
          <Fold more={t.nav.more} less={t.nav.less}>
          <BehindScreen
            parts={t.proof.parts}
            ui={{ item: t.services.ui.item, left: t.services.ui.left, add: t.services.ui.add, reserved: t.services.ui.reserved, lock: t.proof.lock }}
            tests={HERO_TESTS.slice(0, 3).map((x) => x.file.replace('.php', ''))}
            outside={t.proof.outside}
            jumpLabel={t.proof.jump}
          />
          </Fold>
        </section>

        {/* --------------------------------------------------------- rules */}
        <section id="rules" className="rp-sec scroll-mt-24 pt-28 sm:pt-36">
          {/* Six rules on a stage that holds the screen: each floods in from
              its number and covers the last (components/RuleStack.jsx). */}
          <div className="wrap"><BigHead word={BIG.rules} rtl={ar} /></div>
          <Fold more={t.nav.more} less={t.nav.less}><RuleStack eyebrow={t.rules.eyebrow} h={t.rules.h} lede={t.rules.lede} rules={PROCESS[lang]} origins={ORIGINS} V={V} fromLabel={t.rules.from} jumpLabel={t.rules.eyebrow} /></Fold>
        </section>

        {/* ---------------------------------------------------------- tools */}
        {/* The tools, grouped the way the work divides, each group in its
            colour. Beside every tool, one dot per project in that project's
            colour, lit where the tool is actually used: a fact about the
            work, not a rating of the person. Practices that are not a
            package sit under their group's name. */}
        <section id="skills" className="wrap scroll-mt-24 pt-28 sm:pt-36">
          <BigHead word={BIG.skills} rtl={ar}><SectionHead eyebrow={t.skills.eyebrow} h={t.skills.h} lede={t.skills.lede} hue="var(--h-db)" /></BigHead>
          <ToolMap
            label={t.skills.h} notUsed={t.skills.notUsed}
            projects={PROJECTS.map((pr) => ({ slug: pr.slug, name: pr[lang].name, hue: HUE[pr.slug], href: `/${lang}/work/${pr.slug}/` }))}
            groups={CAPABILITIES.map((cap) => ({
              key: cap.key, h: cap[lang].h, b: cap[lang].b, hue: CAP_HUE[cap.key],
              // Laravel is PHP: a project listing only `Laravel 12` still uses PHP.
              tools: cap.items.map((label) => {
                const key = head(label);
                const implied = { php: ['laravel'] }[key] || [];
                return { label, used: PROJECTS.map((pr) => pr.stack.some((st) => head(st) === key || implied.includes(head(st)))) };
              }).filter((x) => x.used.some(Boolean)),
            }))}
          />
        </section>

        {/* ------------------------------------------------------- process */}
        {/* What happens after a client writes, stage by stage: the order is
            the real one, so the stages are numbered. The engineering rules
            above are how the work is done; this is how working together goes. */}
        {/* A route: the heading holds still on one side while the five
            stages pass on the other, along a line that fills as they are
            read; each stage's number thickens and lights as it is reached. */}
        <section id="process" className="wrap scroll-mt-24 pt-28 sm:pt-36">
          <BigHead word={BIG.process} rtl={ar} />
          <div className="rt">
            <div className="rt-head">
              <SectionHead eyebrow={t.process.eyebrow} h={t.process.h} lede={t.process.lede} hue="var(--accent)" />
              <a href="#contact" className="pill wf-cta">{t.hero.cta2} <Icon name={arrow} size={15} /></a>
            </div>
            <div className="rt-list" data-m="route">
              <span className="rt-rail" aria-hidden="true"><span className="rt-fill" /></span>
              <ol className="rt-ol">
              {t.process.steps.map((st, i) => (
                <li key={st.h} className="rt-step">
                  <span className="rt-dot" aria-hidden="true" />
                  <span className="rt-n lat" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div className="rt-copy">
                    <h3 className="rt-h">{st.h}</h3>
                    <p className="rt-b">{st.b}</p>
                  </div>
                </li>
              ))}
              </ol>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- about */}
        {/* Behind the camera: his face, with the mark drawn on it as a seal,
            the name, the one line he works by lit as it is read, how he got
            here in his own words, and four figures the rest of the page
            already proves. */}
        <section id="about" className="wrap scroll-mt-24 pt-28 sm:pt-36">
          <BigHead
            word={BIG.about} rtl={ar} className="bh-about"
            art={(
              <figure className="ab3-face">
                <img src="/ahmed-hd.webp" width={960} height={960} alt={t.about.h} loading="lazy" decoding="async" />
                <span className="ab2-seal" aria-hidden="true"><Logo size={40} /></span>
              </figure>
            )}
          >
            <p className="sec-label" style={{ '--c': 'var(--accent)' }}>{t.about.eyebrow}</p>
            <h2 className="ab2-name" data-m="lines">{t.about.h}</h2>
            <p className="ab2-role">{t.about.role} · {PROFILE.location[lang]}</p>
            <blockquote className="ab2-quote" data-m="read">{t.about.quote}</blockquote>
            <div className="ab2-prose">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="pill">
              <Icon name="github" size={15} />{t.about.code}
            </a>
          </BigHead>
          <ul className="ab2-figs">
            {/* Figures a reader can check: the projects and their screens are
                counted from content/. The experience is said in words, not a
                number of years. */}
            {[
              [t.about.figs.yearsV, t.about.figs.years, 'var(--h-sec)', 'ast'],
              [PROJECTS.length, t.about.figs.projects, 'var(--h-ui)', 'layers'],
              [totalPages, t.about.figs.shots, 'var(--h-api)', 'sel'],
            ].map(([n, l, c, sh]) => (
              <li key={l} style={{ '--c': c }}>
                <Shape name={sh} className="ab2-sx" />
                {typeof n === 'number'
                  ? <span className="lat"><b data-m="count" data-to={n}>{n.toLocaleString('en-US')}</b></span>
                  : <span className="is-words">{n}</span>}
                <small>{l}</small>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------------ timeline */}
        {TIMELINE.length > 0 && (
          <section id="timeline" className="wrap scroll-mt-24 pt-24 sm:pt-28">
            <SectionHead eyebrow={t.timeline.eyebrow} h={t.timeline.h} center />
          </section>
        )}

        {/* --------------------------------------------------- testimonials */}
        {TESTIMONIALS.length > 0 && (
          <section id="testimonials" className="wrap scroll-mt-24 pt-24 sm:pt-28">
            <SectionHead eyebrow={t.testimonials.eyebrow} h={t.testimonials.h} center />
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((x, i) => (
                <li key={x[lang].name} className="card hover-lift rise p-6" style={{ '--i': i }}>
                  <p className="mt-1 text-[15.5px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>{x[lang].quote}</p>
                  <p className="mt-5 text-[14.5px] font-bold">{x[lang].name}</p>
                  <p className="text-[12.5px]" style={{ color: 'var(--ink-3)' }}>{x[lang].role}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ---------------------------------------------- working together */}
        {/* The road from a first message to handover, with the payments on
            it, then the questions a client asks before writing. */}
        <section id="together" className="wrap scroll-mt-24 pt-28 sm:pt-36">
          <BigHead word={BIG.together} rtl={ar}><SectionHead eyebrow={t.together.eyebrow} h={t.together.h} lede={t.together.lede} hue="var(--accent)" /></BigHead>
          <Together t={t.together} whatsapp={PROFILE.links.whatsapp} rtl={ar} shapes={['msg', 'doc', 'layers', 'ok']} />
        </section>

        {/* ------------------------------------------------------- contact */}
        {/* The cream band at the end, as the page's last colour change: the
            closing line read at reading speed, what happens after writing,
            and the form. */}
        <section id="contact" className="band scroll-mt-24" data-m="band">
          <div className="wrap band-in">
            <BigHead word={BIG.contact} rtl={ar} />
            <p className="finale" data-m="read">{t.contact.finale}</p>
            <div className="ct2">
              <div>
                <h2 className="ct2-h" data-m="lines">{t.contact.h}</h2>
                <p className="ct2-b">{t.contact.b}</p>

                <p className="ct-h">{t.contact.next}</p>
                <ol className="ct-steps">
                  {t.contact.steps.map((st, i) => (
                    <li key={st.h}>
                      <span className="ct-n lat" aria-hidden="true">{i + 1}</span>
                      <span><b>{st.h}</b><span>{st.b}</span></span>
                    </li>
                  ))}
                </ol>

                <p className="ct-h">{t.contact.direct}</p>
                <ul className="ch-list">
                  {[
                    ['gmail', t.contact.email, PROFILE.links.email, `mailto:${PROFILE.links.email}`],
                    ['whatsapp', t.contact.whatsapp, '+972 599 520 085', PROFILE.links.whatsapp],
                    ['linkedin', t.contact.linkedin, 'in/ahmedalhawajri', PROFILE.links.linkedin],
                    ['github', t.contact.github, 'ahmedalhawajri89', PROFILE.links.github],
                  ].map(([key, label, sub, href]) => (
                    <li key={key}>
                      <a href={href} className="ch" style={{ '--b': `var(--brand-${key})` }} {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                        <span className="ch-ic"><BrandIcon name={key} size={20} /></span>
                        <span className="ch-t"><b>{label}</b><span className="lat">{sub}</span></span>
                        <Icon name={key === 'gmail' ? arrow : 'external'} size={15} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <ContactForm lang={lang} to={PROFILE.links.email} />
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} links={PROFILE.links} home />
      <BackToTop lang={lang} />
      <WorkMotion rtl={ar} />
      <ShapeMotion />
      <Dock lang={lang} home />
    </>
  );
}
