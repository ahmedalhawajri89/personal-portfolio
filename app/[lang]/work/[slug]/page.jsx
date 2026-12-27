import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS, T } from '../../../../lib/i18n';
import { SITE } from '../../../../lib/site.mjs';
import { PROJECTS, PROFILE } from '../../../../content/projects';
import { STORIES } from '../../../../content/stories';
import { BRIEFS } from '../../../../content/briefs';
import { HERO_TESTS } from '../../../../content/site';
import { shotsOf, coverOf, pagesOf, shotOf } from '../../../../lib/shots';
import { HUE, LIGHT, PROJECT_LIGHT } from '../../../../lib/hues';
import { curtainRoutes } from '../../../../lib/routes';
import { Nav, Dock, Footer, Reveal, ScrollProgress, SmoothScroll, BackToTop } from '../../../../components/Chrome';
import Gallery from '../../../../components/Gallery';
import Sheets from '../../../../components/Sheets';
import LivePaper from '../../../../components/LivePaper';
import Motion from '../../../../components/Motion';
import ProjectShot from '../../../../components/ProjectShot';
import Laptop from '../../../../components/Laptop';
import { AT_WORK, MOBILE_WORK } from '../../../../content/atwork';
import Scenes from '../../../../components/Scenes';
import Curtain from '../../../../components/Curtain';
import Pointer from '../../../../components/Pointer';
import Icon from '../../../../components/Icons';

const LIVE = PROJECTS.filter((p) => shotsOf(p.shots).shots.length > 0);
const pad = (n) => String(n).padStart(2, '0');

export function generateStaticParams() {
  return LANGS.flatMap((lang) => LIVE.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const p = LIVE.find((x) => x.slug === slug);
  if (!p) return {};
  const c = p[lang];
  const title = `${c.name} — ${c.kind} · ${lang === 'ar' ? 'أحمد الحواجري' : 'Ahmed Al-Hawajri'}`;
  const here = `${SITE}/${lang}/work/${slug}/`;
  return {
    title,
    description: c.tagline,
    // Without this the page inherits the layout's canonical, which points at
    // the home page — telling a crawler that every case study is a duplicate
    // of it. The language pair has to be per-page for the same reason.
    alternates: {
      canonical: here,
      languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE}/${l}/work/${slug}/`])),
    },
    openGraph: { type: 'article', url: here, title, description: c.tagline, images: [{ url: lang === 'ar' ? '/og-ar.png' : '/og.png', width: 1200, height: 630 }] },
  };
}

/* Each section of a case study opens the way the home page's do: a label in
   the section's colour, a line drawn across the top, the heading rising out
   of its mask. */
function Head({ label, h, lede }) {
  return (
    <header className="cs-head">
      <span className="sec-rule" data-m="rule" aria-hidden="true" />
      <p className="sec-label">{label}</p>
      {h && <h2 className="cs-h2" data-m="lines">{h}</h2>}
      {lede && <p className="sec-lede">{lede}</p>}
    </header>
  );
}

/* A case study, each thing said once, in the order a client asks.

   The opening: the name, one sentence on what the project is, and the
   product across the full width with the facts under it. Then the problem in
   plain words, with what changed beside it; the product used step by step,
   as a file of sheets (components/Sheets.jsx); the panel the team works in,
   on a laptop, with only the pages the steps did not show; the technical
   part, folded, for developers; and what can be tried today, with the tests
   that guard it. It ends on the next project, in its own colour. */
// Phone captures of the customer's own pages: they don't belong to the team's side.
const BUYER = ['cart', 'checkout', 'invoice', 'book', 'portal'];

export default async function Project({ params }) {
  const { lang, slug } = await params;
  const t = T[lang];
  const d = t.detail;
  const ar = lang === 'ar';
  const p = LIVE.find((x) => x.slug === slug);
  const c = p[lang];
  const data = shotsOf(p.shots);
  const shots = data.shots;
  const idx = LIVE.findIndex((x) => x.slug === slug);
  const next = LIVE[(idx + 1) % LIVE.length];
  const cover = coverOf(p, lang);
  const pages = pagesOf(p.shots);
  const story = STORIES[p.slug]?.[lang];
  const brief = BRIEFS[p.slug];
  const b = brief?.[lang];
  const nb = BRIEFS[next.slug]?.[lang];
  const hue = HUE[p.slug];
  const light = PROJECT_LIGHT[p.slug];
  // The tests that belong to this project. Derived from the same list the
  // home page indexes, filtered to here — so a case study cannot claim a test
  // the index does not also carry.
  const held = HERO_TESTS.filter((x) => x.project === p.slug || x.project === p.shots);
  const more = brief?.tests ? brief.tests - held.length : 0;
  const src = (f) => `/shots/${p.shots}/${f}`;
  const arrow = ar ? 'arrowLeft' : 'arrowRight';

  // The laptop's tour: the front page, then the pages the product is used
  // in, each a whole-page capture with its own address.
  const md = (f) => existsSync(join(process.cwd(), 'public', 'shots', p.shots, f.replace(/\.webp$/, '-md.webp'))) ? src(f.replace(/\.webp$/, '-md.webp')) : null;
  const demoHost = (() => { try { return new URL(p.demo).host; } catch { return ''; } })();
  // Pages the steps already show are left out: no screen appears twice.
  const told = new Set((brief?.journey || []).map((x) => x.shot));
  const tour = (AT_WORK[p.slug] || [])
    .filter(([k]) => k !== cover.key && !told.has(k))
    .map(([k, a, e]) => {
      const sh = shotOf(p.shots, k, lang);
      const name = ar ? a : e;
      return sh && sh.device === 'desktop' && {
        name, src: src(sh.file), md: md(sh.file), w: sh.w, h: sh.h,
        url: demoHost + (sh.path || ''), alt: `${c.name}: ${name}`,
      };
    })
    .filter(Boolean)
    .slice(0, 4);
  // A phone's tour: the product's own small-screen pages, top of each.
  const phoneTour = (MOBILE_WORK[p.slug] || [])
    .filter(([k]) => !BUYER.includes(k)).filter(([k]) => !told.has(k)).map(([k, a, e]) => {
    const all = data.shots.filter((x) => x.key === k && x.device !== 'desktop');
    const sh = all.find((x) => x.locale === lang) || all[0];
    const name = ar ? a : e;
    return sh && { name, src: src(sh.thumb || sh.file), md: null, w: sh.tw || sh.w, h: sh.th || sh.h, url: '', alt: `${c.name}: ${name}` };
  }).filter(Boolean);

  // A step whose screen has no capture is dropped rather than shown empty.
  // On a phone a step shows its page as a phone shows it, where that was
  // captured: a desktop page shrunk to a phone's width is too small to read.
  const steps = (brief?.journey || []).map((st) => {
    const sh = shotOf(p.shots, st.shot, lang);
    if (!sh) return null;
    const mob = data.shots.filter((s) => s.key === st.shot && s.device === 'mobile');
    const m = mob.find((s) => s.locale === lang) || mob[0];
    return {
      h: st[lang].h, b: st[lang].b, path: sh.path,
      file: src(sh.file), w: sh.w, ih: sh.h,
      // A 960px copy for the tour frame where scripts/shots-md.mjs made one.
      md: existsSync(join(process.cwd(), 'public', 'shots', p.shots, sh.file.replace(/\.webp$/, '-md.webp'))) ? src(sh.file.replace(/\.webp$/, '-md.webp')) : null,
      thumb: src(sh.thumb), tw: sh.tw, th: sh.th,
      phone: m ? { src: src(m.thumb), w: m.tw, h: m.th } : null,
      alt: `${c.name} — ${ar ? sh.labelAr : sh.labelEn}`,
    };
  }).filter(Boolean);

  const team = tour.length > 1;
  const phoneTeam = phoneTour.length > 1;
  const inside = story ? [...story.solution, ...story.extras] : [];
  const named = (x) => x.replace('{n}', c.name);

  const chapters = [
    b && { id: 'context', name: d.ch.context, hue: LIGHT.accent },
    steps.length > 0 && { id: 'journey', name: d.ch.journey, hue: light },
    team && { id: 'team', name: d.ch.team, hue: light },
    inside.length > 0 && { id: 'solution', name: d.ch.solution, hue: LIGHT.api },
    { id: 'outcome', name: d.ch.outcome, hue: LIGHT.test },
  ].filter(Boolean);

  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Reveal />
      <Motion />
      <LivePaper />
      <Curtain routes={curtainRoutes(lang)} here={`/${lang}/work/${slug}/`} />
      <Pointer label={t.work.view} />
      <Scenes chapters={chapters} />
      <Nav lang={lang} path={`/work/${slug}/`} title={c.name} />

      <main id="main" className="cs" style={{ '--c': hue }}>
        {/* ------------------------------------------------------ opening */}
        <header className="wrap cs-hero">
          <div className="cs-top">
            <div>
              <p className="cs-crumb cs-in" style={{ '--d': '0s' }}><span>{c.kind}</span><i aria-hidden="true" /><span className="lat">{p.year}</span></p>
              <h1 className="cs-name"><span className="cs-mask"><span className="cs-rise">{c.name}</span></span></h1>
            </div>
            <div className="cs-in" style={{ '--d': '.18s' }}>
              <p className="cs-hook">{b?.hook || c.tagline}</p>
              <div className="cs-ctas">
                {p.demo && (
                  <a href={p.demoLang ? `${p.demo}?lang=${lang}` : p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-magnetic>
                    {d.demo} <Icon name="external" size={15} />
                  </a>
                )}
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Icon name="github" size={16} /> {d.code}
                </a>
              </div>
            </div>
          </div>

          <div className="cs-art cs-in" style={{ '--d': '.12s' }}>
            <ProjectShot p={p} lang={lang} label={`${c.name}: ${c.kind}`} wide />
          </div>

          <dl className="cs-facts">
            <div><dt>{d.about.stack}</dt><dd className="lat">{(p.main || p.stack.slice(0, 6)).join(', ')}</dd></div>
            <div><dt>{d.about.langs}</dt><dd>{d.about.langsV}</dd></div>
            <div><dt>{d.about.screens}</dt><dd className="lat">{pages}</dd></div>
            {brief?.tests > 0 && <div><dt>{d.about.tests}</dt><dd className="lat">{brief.tests.toLocaleString('en-US')}</dd></div>}
          </dl>
        </header>

        {/* ------------------------------------------------------ problem */}
        {b && (
          <section id="context" className="wrap cs-sec scroll-mt-24" style={{ '--c': 'var(--accent)' }}>
            <div className="cs-tell">
              <Head label={d.story.label} h={b.story.h} />
              <p>{b.story.p}</p>
            </div>
            <div className="cs-vs" role="table" aria-label={d.story.label}>
              <div role="row" className="cs-vs-h"><span role="columnheader">{d.story.before}</span><span role="columnheader">{named(d.story.now)}</span></div>
              {b.story.rows.map(([was, now]) => (
                <div role="row" key={was} className="cs-vs-r rise">
                  <p role="cell"><Icon name="x" size={15} />{was}</p>
                  <p role="cell"><Icon name="check" size={15} />{now}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* -------------------------------------------------------- steps */}
        {steps.length > 0 && (
          <section id="journey" className="wrap cs-sec scroll-mt-24">
            <Head label={d.ch.journey} h={named(d.journey.h)} />
            <Sheets steps={steps} open={d.tourOpen} />
          </section>
        )}

        {/* --------------------------------------------------------- team */}
        {team && (
          <section id="team" className={`wrap cs-sec scroll-mt-24${phoneTeam ? '' : ' cs-wide'}`}>
            <Head label={d.team.label} h={d.team.h} />
            <Laptop screens={tour} label={d.screenK} pauseL={d.tourPause} playL={d.tourPlay} className="lt-wide" />
            {phoneTeam && <Laptop phone screens={phoneTour} label={d.screenK} pauseL={d.tourPause} playL={d.tourPlay} className="lt-narrow" />}
          </section>
        )}

        {/* ------------------------------------------------- all screens */}
        {/* Right after the product has been shown: the rest of it, one click away. */}
        <div id="gallery" className="wrap gx scroll-mt-24">
          <Gallery lang={lang} project={p.shots} data={data} skip={cover.key} h={d.screensH.replace('{k}', pages)} b={named(d.screensP)} />
        </div>

        {/* ------------------------------------------------------- inside */}
        {inside.length > 0 && (
          <section id="solution" className="wrap cs-sec cs-in2 scroll-mt-24" style={{ '--c': 'var(--h-api)' }}>
            <Head label={d.ch.solution} h={d.solutionH} />
            <div className="cs-acc">
              {inside.map((x, i) => (
                <details key={x.h} open={i === 0}>
                  <summary><h3>{x.h}</h3><i aria-hidden="true" /></summary>
                  <p>{x.b}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* -------------------------------------------------------- ready */}
        <section id="outcome" className="wrap cs-sec scroll-mt-24" style={{ '--c': 'var(--h-test)' }}>
          <Head label={d.ch.outcome} h={d.outcome.h} />
          <div className="cs-done">
            {b && (
              <ul className="cs-delivered">
                {b.delivered.map((x, i) => (
                  <li key={x} className="rise" style={{ '--i': i }}>
                    <span aria-hidden="true"><Icon name="check" size={12} /></span><span>{x}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* The test files that guard this project, by name. Projects
                without one skip it. */}
            {held.length > 0 && (
              <div className="cs-run" aria-label={d.testsH} role="group">
                <p className="cs-run-bar">{d.testsH}</p>
                <ul>
                  {held.map((x, i) => (
                    <li key={x.file} className="rise" style={{ '--i': i + 1 }}>
                      <span className="cs-pass lat">PASS</span>
                      <span className="cs-rule">{x[lang]}</span>
                      <span className="cs-file lat">{p.shots}/tests/{x.file}</span>
                    </li>
                  ))}
                </ul>
                {more > 0 && <p className="cs-more">{d.testsMore.replace('{n}', more.toLocaleString('en-US'))}</p>}
              </div>
            )}
          </div>
        </section>

        {/* ------------------------------------------------- next project */}
        {/* The next project as a scene of its own, in its own colour: its
            cover playing, its name large, the promise it makes. */}
        <nav id="next" className="wrap cs-sec" aria-label={d.next_project}>
          <a href={`/${lang}/work/${next.slug}/`} className="cs-next" style={{ '--c': HUE[next.slug] }} data-cursor="view">
            <span className="cs-next-copy">
              <span className="cs-next-k"><span className="lat">{pad(((idx + 1) % LIVE.length) + 1)}</span>{d.next_project}</span>
              <span className="cs-next-name">{next[lang].name}</span>
              <span className="cs-next-hook">{nb?.hook || next[lang].tagline}</span>
              <span className="cs-next-go" aria-hidden="true"><Icon name={arrow} size={20} /></span>
            </span>
            <span className="cs-next-art" aria-hidden="true">
              <ProjectShot p={next} lang={lang} label={next[lang].name} />
            </span>
          </a>
        </nav>
      </main>

      <Footer lang={lang} links={PROFILE.links} />
      <BackToTop lang={lang} />
      <Dock lang={lang} path={`/work/${slug}/`} chapters={[...chapters.map(({ id, name }) => ({ id, name })), { id: 'next', name: d.next_project }]} title={c.name} />
    </>
  );
}
