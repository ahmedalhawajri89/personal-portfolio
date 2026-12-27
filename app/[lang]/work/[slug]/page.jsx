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
import Journey from '../../../../components/Journey';
import Brief from '../../../../components/Brief';
import LivePaper from '../../../../components/LivePaper';
import Motion from '../../../../components/Motion';
import ProjectShot from '../../../../components/ProjectShot';
import Laptop from '../../../../components/Laptop';
import { AT_WORK, MOBILE_WORK } from '../../../../content/atwork';
import Scenes from '../../../../components/Scenes';
import Curtain from '../../../../components/Curtain';
import Pointer from '../../../../components/Pointer';
import Icon from '../../../../components/Icons';
import Fold from '../../../../components/Fold';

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

/* A case study, in the order a client asks the questions, in the project's
   own colour from the first frame to the last.

   The opening is the project's cover -- the same drawn scene that stands for
   it on the home page, playing -- beside its name set large and the promise
   it makes. Then the product itself in its browser frame, which comes up to
   full size as it is reached; four short answers (for whom, what was wrong,
   what it does, what was handed over), played one at a time like stories
   (components/Brief.jsx); what it was like before; the product
   walked once through its real screens; how it was built so the promises
   hold; and what was delivered, with the tests that still guard it. It ends
   on the next project as a scene of its own, in that project's colour.

   The chapter marker in the corner is the home page's (components/
   Scenes.jsx), so moving from the home page into a project is one film,
   not a change of site. */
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
  // The page at the top of the case study is the cover; the tour starts
  // after it, so the same screen is not shown twice in a row.
  const tour = (AT_WORK[p.slug] || [])
    .filter(([k]) => k !== cover.key)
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
  const phoneTour = (MOBILE_WORK[p.slug] || []).map(([k, a, e]) => {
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

  // Figures that can be checked: the screens and captures are counted from
  // the gallery below, the tests from the repository.
  const outcome = [
    [pages, d.outcome.pages],
    [shots.length, d.outcome.shots],
    brief?.tests ? [brief.tests, d.outcome.tests] : null,
    [2, d.outcome.langs],
  ].filter(Boolean);

  const chapters = [
    b && { id: 'glance', name: d.ch.glance, hue: light },
    b && { id: 'context', name: d.ch.context, hue: LIGHT.accent },
    steps.length > 0 && { id: 'journey', name: d.ch.journey, hue: light },
    story && { id: 'solution', name: d.ch.solution, hue: LIGHT.api },
    { id: 'outcome', name: d.ch.outcome, hue: LIGHT.test },
    { id: 'gallery', name: d.ch.gallery, hue: light },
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
          <p className="cs-crumb cs-in" style={{ '--d': '0s' }}>
            <span className="lat">{pad(idx + 1)} / {pad(LIVE.length)}</span>
            <i aria-hidden="true" />
            <span>{c.kind}</span>
            <i aria-hidden="true" />
            <span className="lat">{p.year}</span>
          </p>

          <div className="cs-hgrid">
            <div className="cs-copy">
              <h1 className="cs-name"><span className="cs-mask"><span className="cs-rise">{c.name}</span></span></h1>
              <p className="cs-hook cs-in" style={{ '--d': '.18s' }}>{b?.hook || c.tagline}</p>
              <div className="cs-ctas cs-in" style={{ '--d': '.4s' }}>
                {p.demo && (
                  <a href={p.demoLang ? `${p.demo}?lang=${lang}` : p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-magnetic>
                    {d.demo} <Icon name="external" size={15} />
                  </a>
                )}
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Icon name="github" size={16} /> {d.code}
                </a>
              </div>
              {/* The case in two lines, for a client who reads only this: what
                  was wrong, and what the product does about it -- both from
                  the brief -- then the figures that are true of it. */}
              {b && (
                <section className="cs-sum cs-in" style={{ '--d': '.26s' }} aria-label={d.sum.label}>
                  {/* Read as a change under review: what was there, removed;
                      what replaced it, added; and the checks it passed. */}
                  <div className="cs-diff">
                    <p className="cs-diff-file lat" aria-hidden="true">
                      <span className="cs-diff-dots"><i /><i /><i /></span>{p.slug}.diff
                      <span className="cs-diff-stat"><b>+1</b> <s>−1</s></span>
                    </p>
                    <div className="cs-diff-line is-del">
                      <span className="cs-diff-g lat" aria-hidden="true">−</span>
                      <p><span className="cs-diff-k">{d.sum.before}</span><span className="cs-diff-t">{b.problem}</span></p>
                    </div>
                    <div className="cs-diff-line is-add">
                      <span className="cs-diff-g lat" aria-hidden="true">+</span>
                      <p><span className="cs-diff-k">{d.sum.after}</span><span className="cs-diff-t">{b.does}</span></p>
                    </div>
                    <ul className="cs-checks">
                      {BRIEFS[p.slug]?.tests > 0 && <li><i aria-hidden="true">✓</i><b className="lat">{BRIEFS[p.slug].tests.toLocaleString('en-US')}</b>{d.outcome.tests}</li>}
                      <li><i aria-hidden="true">✓</i><b className="lat">{pagesOf(p.shots)}</b>{d.outcome.pages}</li>
                      <li><i aria-hidden="true">✓</i><b className="lat">2</b>{d.outcome.langs}</li>
                    </ul>
                  </div>
                </section>
              )}
              <ul className="cs-stack cs-in" style={{ '--d': '.3s' }}>
                {p.stack.slice(0, 6).map((x) => <li key={x} className="lat">{x}</li>)}
              </ul>
            </div>

            <div className="cs-art cs-in" style={{ '--d': '.12s' }}>
              <ProjectShot p={p} lang={lang} label={`${c.name}: ${c.kind}`} />
            </div>
          </div>

          <p className="cs-cue cs-in" style={{ '--d': '.6s' }} aria-hidden="true"><i />{d.scroll}</p>
        </header>

        {/* ------------------------------------------------------- screen */}
        {/* The product on a laptop that opens as it is reached, then tours
            its working pages by itself (components/Laptop.jsx). */}
        <div className="wrap">
          <Laptop screens={tour} label={d.screenK} pauseL={d.tourPause} playL={d.tourPlay} className={phoneTour.length ? 'lt-wide' : ''} />
          {phoneTour.length > 0 && <Laptop phone screens={phoneTour} label={d.screenK} pauseL={d.tourPause} playL={d.tourPlay} className="lt-narrow" />}
        </div>

        {/* ------------------------------------------------------- glance */}
        {b && (
          <section id="glance" className="wrap cs-sec scroll-mt-24" aria-label={d.ch.glance}>
            <p className="sec-label cs-glance-k">{d.ch.glance}</p>
            <Brief rtl={ar} label={d.ch.glance} items={[
              { q: d.glance.who, a: b.who },
              { q: d.glance.problem, a: b.problem },
              { q: d.glance.does, a: b.does },
              { q: d.glance.delivered, a: b.delivered },
            ]} />
          </section>
        )}

        {/* ------------------------------------------------------ context */}
        {/* The problem as the people who had it would tell it, lit word by
            word as it is read, then the pains it is made of. */}
        {b && (
          <section id="context" className="wrap cs-sec scroll-mt-24" style={{ '--c': 'var(--accent)' }}>
            <Head label={d.context.h} />
            <p className="cs-read" data-m="read">{b.context}</p>
            <ul className="cs-pains">
              {b.pains.map((x, i) => (
                <li key={x.h} className="rise" style={{ '--i': i }}>
                  <span className="cs-x" aria-hidden="true"><Icon name="x" size={14} /></span>
                  <b>{x.h}</b>
                  <span>{x.b}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ------------------------------------------------------ journey */}
        {steps.length > 0 && (
          <section id="journey" className="wrap cs-sec scroll-mt-24">
            <Head label={d.ch.journey} h={d.journey.h} lede={d.journey.lede} />
            <Journey steps={steps} labels={{ open: d.tourOpen }} />
          </section>
        )}

        {/* ----------------------------------------------------- solution */}
        {story && (
          <section id="solution" className="wrap cs-sec scroll-mt-24" style={{ '--c': 'var(--h-api)' }}>
            <Head label={d.story.solution} h={d.solutionH} lede={d.built.lede} />
            <ol className="cs-steps">
              {story.solution.map((x, i) => (
                <li key={x.h} className="cs-step rise">
                  <span className="cs-num lat" aria-hidden="true">{pad(i + 1)}</span>
                  <h3>{x.h}</h3>
                  <p>{x.b}</p>
                </li>
              ))}
            </ol>

            <p className="cs-k">{d.story.extras}</p>
            <Fold small more={t.nav.more} less={t.nav.less}>
            <ul className="cs-extras">
              {story.extras.map((x, i) => (
                <li key={x.h} className="rise" style={{ '--i': i }}>
                  <h3>{x.h}</h3>
                  <p>{x.b}</p>
                </li>
              ))}
            </ul>
            </Fold>
          </section>
        )}

        {/* ------------------------------------------------------ outcome */}
        <section id="outcome" className="wrap cs-sec scroll-mt-24" style={{ '--c': 'var(--h-test)' }}>
          <Head label={d.outcomeK} h={d.outcome.h} />
          <dl className="cs-figs">
            {outcome.map(([n, l]) => (
              <div key={l}>
                <dd className="lat" data-m="count" data-to={n}>{n.toLocaleString('en-US')}</dd>
                <dt>{l}</dt>
              </div>
            ))}
          </dl>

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

            {/* The part that says it still holds: the actual test files, set
                as the run that proves them. Projects without one skip it. */}
            {held.length > 0 && (
              <div className="cs-run" aria-label={d.testsH} role="group">
                <div className="cs-run-bar" aria-hidden="true">
                  <span className="cs-run-dots"><i /><i /><i /></span>
                  <span className="lat">./vendor/bin/pest</span>
                </div>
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

        {/* ------------------------------------------------------ gallery */}
        {/* The complete capture set, folded away as evidence rather than the
            argument -- the journey above is what the page says. */}
        <section id="gallery" className="wrap cs-sec scroll-mt-24">
          <Head label={d.ch.gallery} h={d.galleryH} lede={d.galleryLede} />
          <Gallery lang={lang} project={p.shots} data={data} collapsible />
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
