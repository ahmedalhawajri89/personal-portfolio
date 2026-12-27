'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { T, other } from '../lib/i18n';
import { PROFILE, PROJECTS } from '../content/projects';
import Icon, { P as ICON_PATHS } from './Icons';
import BrandIcon from './BrandIcon';
import LangFx from './LangFx';
import { loadMotion, whenIdle, motionWanted } from '../lib/motion';

/* Inertial scrolling for a mouse or trackpad, from the one engine every
   animation on the page shares (lib/motion.js): Lenis driven by GSAP's ticker.
   It starts when the page is idle, off for touch and for reduced motion, and
   anchor links go through it too, landing on each section's scroll-margin. */
export function SmoothScroll() {
  // Off-screen sections skip layout until they near the screen (see
  // globals.css). Any jump must be computed against real heights, so the
  // first in-page link click or hash change lays the whole page out first --
  // in the capture phase, before Lenis or the browser reads the target.
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains('cv-off')) return;
    const full = () => {
      root.classList.add('cv-off');
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('hashchange', onHash);
    };
    const onClick = (e) => {
      const a = e.target.closest?.('a[href*="#"]');
      if (a && a.pathname === location.pathname) full();
    };
    // A hash typed into the address bar (or reached with Back) scrolls before
    // hashchange fires, against guessed heights; lay out, then land again.
    const onHash = () => {
      full();
      const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('hashchange', onHash);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);
  useEffect(() => (motionWanted() ? whenIdle(() => { loadMotion(); }) : undefined), []);
  return null;
}

/* Reveal-on-scroll that can never hide content that is already on screen:
   anything within the first viewport is marked seen immediately. */
export function Reveal() {
  useEffect(() => {
    // A masked heading starts clipped to nothing, and an element with no
    // visible area never reports itself as intersecting -- observing it
    // directly left every section heading hidden for good. So each group of
    // masked lines is revealed by watching the box that contains them.
    const masks = Array.from(new Set(Array.from(document.querySelectorAll('.mask-rise')).map((m) => m.parentElement)));
    const showMasks = (box) => box.querySelectorAll(':scope > .mask-rise').forEach((m) => m.classList.add('seen'));
    const mio = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { showMasks(e.target); mio.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0 }
    );
    masks.forEach((box) => mio.observe(box));
    const els = Array.from(document.querySelectorAll('.rise'));
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('seen');
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('seen')),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    els.forEach((el) => !el.classList.contains('seen') && io.observe(el));

    // The endless animations (the contact card's spinning border and the
    // pipeline's travelling dot) run only while on screen. Unlike `.seen`,
    // this toggles both ways: scroll away and they stop costing anything.
    const anims = document.querySelectorAll('.gradient-border, .pipe, .bento');
    const live = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.classList.toggle('in-view', e.isIntersecting)));
    anims.forEach((el) => live.observe(el));

    return () => { io.disconnect(); live.disconnect(); mio.disconnect(); };
  }, []);
  return null;
}

/* How far down the page we are, as --p, on the elements that draw it (those
   marked data-progress: the header's line). It used to be set on the root,
   where every element on the page inherits it, so each scroll frame made the
   browser restyle the whole document -- measured at about 9 ms a frame, 16 s
   of a 19 s scroll, and the reason scrolling felt heavy. Set on the header
   alone, a frame restyles a handful of elements. */
export function ScrollProgress() {
  useEffect(() => {
    const h = document.documentElement;
    let last = '';
    const on = () => {
      const v = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)).toFixed(4);
      if (v === last) return;
      last = v;
      document.querySelectorAll('[data-progress]').forEach((el) => el.style.setProperty('--p', v));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}

/* Drives every `.tl` timeline: --tl-p is how far the viewport's focus line
   (45% down the screen) has travelled through the list, so the fill grows on
   the way down and shrinks on the way up. Items whose dot is above that line
   get `.on`. */
export function TimelineScroll() {
  useEffect(() => {
    const lists = Array.from(document.querySelectorAll('.tl, .rules'));
    if (!lists.length) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lists.forEach((tl) => tl.querySelectorAll('li').forEach((li) => li.classList.add('on')));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const focus = window.innerHeight * 0.45;
      lists.forEach((tl) => {
        const r = tl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (focus - r.top) / r.height));
        tl.style.setProperty('--tl-p', p.toFixed(4));
        let reached = 0;
        tl.querySelectorAll(':scope li').forEach((li) => {
          const dot = li.getBoundingClientRect().top + 35;
          const on = dot <= focus;
          li.classList.toggle('on', on);
          if (on) reached++;
        });
        // which rule is current, for the counter beside the list (CSS counter)
        tl.style.setProperty('--tl-n', String(Math.max(1, reached)));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

/* Cycles through a list of phrases; the widest one reserves the space. */
export function Rotating({ words, interval = 2600 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="rot">
      {words.map((w, n) => (
        <span key={w} aria-hidden={n !== i}>{w}</span>
      ))}
    </span>
  );
}

/* Subtle 3D tilt for cards. Pointer-only, no effect on touch. */
export function Tilt({ children, className, max = 6 }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg) translateY(-4px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };
  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ transition: 'transform .5s cubic-bezier(.22,1,.36,1), box-shadow .5s, border-color .3s', willChange: 'transform' }}
    >
      {children}
    </div>
  );
}

export function ThemeToggle({ lang }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.getAttribute('data-theme') === 'dark');
  }, []);
  const apply = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    // Keep the browser chrome in step with the page it frames.
    document.querySelector('meta[name=theme-color]')
      ?.setAttribute('content', next === 'dark' ? '#0E0E0C' : '#FFFFFF');
    try { localStorage.setItem('theme', next); } catch {}
    setDark(!dark);
  };
  // The switch is a reveal, not a fade: the page in its new colours opens
  // out of the button in a circle until it has covered the screen. The View
  // Transitions API holds a picture of the old page and of the new one; GSAP
  // drives the circle's radius on the new picture (--vt-r, read by the
  // ::view-transition-new rule in globals.css), so the curve of the reveal
  // is GSAP's and the content inside it is the real page, not a flat colour.
  // The icon turns over with it. Reduced motion, or a browser without the
  // API, gets the switch alone.
  const icon = useRef(null);
  const flip = async (e) => {
    const root = document.documentElement;
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const [{ gsap }] = await Promise.all([import('gsap')]);
    root.style.setProperty('--vt-x', `${x}px`);
    root.style.setProperty('--vt-y', `${y}px`);
    root.style.setProperty('--vt-r', '0px');
    root.classList.add('vt-theme');
    const vt = document.startViewTransition(apply);
    try {
      await vt.ready;
      gsap.fromTo(root, { '--vt-r': '0px' }, { '--vt-r': `${radius}px`, duration: 1.1, ease: 'expo.inOut' });
      if (icon.current) gsap.fromTo(icon.current, { rotate: -180, scale: 0.4 }, { rotate: 0, scale: 1, duration: 0.9, ease: 'back.out(2)' });
      await vt.finished;
    } finally {
      root.classList.remove('vt-theme');
    }
  };
  const t = T[lang];
  return (
    <button
      onClick={flip}
      aria-label={dark ? t.themeLight : t.themeDark}
      title={dark ? t.themeLight : t.themeDark}
      className="icon-btn"
    >
      <span ref={icon} style={{ display: 'grid' }}><Icon name={dark ? 'sun' : 'moon'} size={16} /></span>
    </button>
  );
}

/* Floating glass dock. Tracks the active section on the home page. */
/* The in-page section navigation.
 *
 * It used to carry the header's four links, which is why it read as an
 * ornament rather than a map: a rail that lists half the page cannot tell
 * anyone where they are in it. It now carries every section the page
 * actually renders, and the header keeps its four — two lists because they
 * answer two questions. The header asks "where do you want to go on this
 * site"; the rail answers "where are you in this page, and what is left".
 *
 * The marks are the same short rules used elsewhere rather than the dots a
 * carousel would use: length and weight carry the state, and the accent —
 * spent nowhere else in this component — marks the section in view.
 */
export function Nav({ lang, path = '', home = false, title = '' }) {
  const t = T[lang];
  const o = other(lang);
  const ar = lang === 'ar';
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  // Once the page moves the bar gathers into one capsule with every link in
  // it. The change of shape is played by GSAP Flip from the shape it had, so
  // the bar visibly gathers rather than jumping (where motion is loaded).
  const inRef = useRef(null);
  const flipRef = useRef(null);
  const pending = useRef(null);
  const scrolledNow = useRef(false);
  const reshape = (change) => {
    const F = flipRef.current;
    if (F && inRef.current) pending.current = F.getState(inRef.current, { props: 'borderRadius' });
    change();
  };

  // At the top of the page the header is an open editorial bar across the
  // measure: the mark, the name with the role under it, the places a reader
  // jumps to, and on the far side the language, the theme and the one action. Once the page moves it gathers itself into a
  // floating capsule -- the mark, the links and the action -- so it takes
  // less of the screen the more there is to read under it. Contact is the
  // call to action, not a sixth link.
  // Five stops: the work, what he offers, the engineering proof (problems,
  // the layers behind the screen, the rules and the tools all light
  // "Engineering"), how working together goes, and him.
  const links = [
    ['work', t.nav.work],
    ['services', t.nav.services],
    ['problems', t.nav.proof],
    ['process', t.nav.process],
    ['about', t.nav.about],
  ];
  const watched = ['home', 'work', 'services', 'problems', 'proof', 'rules', 'skills', 'process', 'about', 'contact'];

  // Reading down, the capsule gets out of the way; any upward move brings it
  // back, and so does a pointer at the top edge. Travel is accumulated per
  // direction, so a few pixels of scroll anchoring from lazy images never
  // flaps it in and out mid-read.
  useEffect(() => {
    let last = window.scrollY, run = 0;
    const on = () => {
      const y = window.scrollY;
      const next = y > 24;
      if (next !== scrolledNow.current) {
        scrolledNow.current = next;
        reshape(() => setScrolled(next));
      }
      const d = y - last;
      if (d) {
        run = (d > 0) === (run > 0) ? run + d : d;
        if (y < 140) setAway(false);
        else if (run > 24) setAway(true);
        else if (run < -24) setAway(false);
        last = y;
      }
    };
    on();
    const peek = (e) => { if (e.clientY < 10) setAway(false); };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('mousemove', peek, { passive: true });
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('mousemove', peek); };
  }, []);

  useEffect(() => {
    if (!home) return;
    const secs = watched.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((x, y) => y.intersectionRatio - x.intersectionRatio)[0];
        // The engineering sections all answer to one link.
        if (v) setActive({ proof: 'problems', rules: 'problems', skills: 'problems' }[v.target.id] || v.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.2, 0.5] }
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [home]);

  // One lit pill with a line along its foot, under the section you are in,
  // and under the link the pointer is on while it is over the bar. It moves
  // as two edges rather than one box: the edge in the direction of travel
  // leaves first and fast, the other follows a beat later, so the pill
  // stretches toward the link it is going to and gathers itself there. It
  // appears with a small spring where there was none, and presses when a
  // link is chosen. Measured from the links themselves, so it fits any label
  // in either language, and measured again when the bar changes shape.
  const navRef = useRef(null);
  const indRef = useRef(null);
  const gsapRef = useRef(null);
  const hovering = useRef(false);
  const edge = useRef({ l: 0, r: 0, shown: false });
  useEffect(() => {
    import('gsap').then((m) => { gsapRef.current = m.gsap; });
    // Flip only where decorative motion runs (not on a phone, not for
    // reduced motion); elsewhere the bar changes shape at once.
    if (motionWanted()) Promise.all([import('gsap'), import('gsap/Flip')]).then(([{ gsap }, { Flip }]) => { gsap.registerPlugin(Flip); flipRef.current = Flip; });
  }, []);

  // Play the change of shape from where it was.
  useLayoutEffect(() => {
    const state = pending.current, F = flipRef.current;
    pending.current = null;
    if (!state || !F || !inRef.current) return;
    const gsap = gsapRef.current, el = inRef.current;
    const items = el.querySelectorAll('.tb-brand, .tb-nav a, .tb-extra > *, .tb-cta');
    // Back at the top the bar is played from the shape it had. Gathering,
    // the capsule drops in from above out of a blur, a thread of the accent
    // draws itself along its lower edge from the middle, and the links come
    // in one after another.
    if (!scrolled || !gsap) { F.from(state, { duration: 0.6, ease: 'expo.out', scale: false, simple: true }); return; }
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .fromTo(el, { y: -26, autoAlpha: 0, filter: 'blur(10px)' }, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.7, clearProps: 'transform,opacity,visibility,filter' })
      .fromTo(el.querySelector('.tb-thread'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.inOut' }, 0.15)
      .fromTo(items, { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out', stagger: 0.04, clearProps: 'transform,opacity,visibility' }, 0.18);
  }, [scrolled]); // eslint-disable-line react-hooks/exhaustive-deps

  const draw = () => {
    const el = indRef.current, s = edge.current;
    if (el) { el.style.left = `${s.l}px`; el.style.width = `${s.r - s.l}px`; }
  };
  const moveTo = (a) => {
    const el = indRef.current, gsap = gsapRef.current, s = edge.current;
    if (!el) return;
    const motion = gsap && matchMedia('(prefers-reduced-motion: no-preference)').matches;    if (!a) {
      if (!s.shown) return;
      s.shown = false;
      if (motion) gsap.to(el, { autoAlpha: 0, scale: 0.7, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
      else el.style.visibility = 'hidden';
      return;
    }
    const l = a.offsetLeft, r = l + a.offsetWidth;
    if (!motion || !s.shown) {
      if (gsap) gsap.killTweensOf(s);
      Object.assign(s, { l, r, shown: true });
      draw();
      if (motion) gsap.fromTo(el, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2.2)', overwrite: 'auto' });
      else { el.style.visibility = 'visible'; el.style.opacity = '1'; }
      return;
    }
    const right = l > s.l;
    const lead = { duration: 0.34, ease: 'power3.out' };
    const trail = { duration: 0.62, ease: 'power3.inOut', delay: 0.04 };
    gsap.to(s, { r, ...(right ? lead : trail), overwrite: 'auto', onUpdate: draw });
    gsap.to(s, { l, ...(right ? trail : lead), overwrite: 'auto', onUpdate: draw });
  };
  const linkOf = (id) => navRef.current?.querySelector(`a[data-id="${id}"]`);

  // The section in view, whenever the pointer is not choosing.
  useEffect(() => { if (!hovering.current) moveTo(linkOf(active)); }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  // The bar changed shape: put the pill back under its link, without travel.
  useEffect(() => {
    const fit = () => {
      const a = linkOf(active), s = edge.current;
      if (!a || !s.shown) return;
      gsapRef.current?.killTweensOf(s);
      Object.assign(s, { l: a.offsetLeft, r: a.offsetLeft + a.offsetWidth });
      draw();
    };
    const late = setTimeout(fit, 560);
    window.addEventListener('resize', fit);
    return () => { clearTimeout(late); window.removeEventListener('resize', fit); };
  }, [scrolled]); // eslint-disable-line react-hooks/exhaustive-deps

  const navOver = (e) => {
    const a = e.target.closest?.('a[data-id]');
    if (!a) return;
    hovering.current = true;
    moveTo(a);
  };
  const navLeave = () => { hovering.current = false; moveTo(linkOf(active)); };
  const press = () => {
    const gsap = gsapRef.current;
    if (gsap && indRef.current) gsap.fromTo(indRef.current, { scaleY: 0.78 }, { scaleY: 1, duration: 0.6, ease: 'elastic.out(1,0.45)' });
  };

  const link = (id) => (home ? `#${id}` : `/${lang}/#${id}`);
  // A label that rolls on hover: the word slides up and its twin rises in
  // from below. The twin is drawn by CSS from data-t and carries no text of
  // its own for a screen reader; the link's name is the label once.
  const roll = (label) => <span className="roll" aria-hidden="true"><span className="roll-in" data-t={label}>{label}</span></span>;

  return (
    <>
    {/* Outside the bar: the bar moves by transform, which would hold a
        fixed overlay inside it. */}
    <LangFx lang={lang} />
    <div className={`tb${scrolled ? ' is-scrolled' : ''}${away ? ' is-away' : ''}`} data-progress>
      <header className="tb-in" ref={inRef}>
        <span className="tb-thread" aria-hidden="true" />
        <a href={`/${lang}/`} className="tb-brand">
          <span className="tb-logo"><Logo /></span>
          <span className="tb-id">
            <Wordmark name={PROFILE.name[lang]} ar={lang === 'ar'} />
          </span>
        </a>

        {home ? (
          <nav ref={navRef} className="tb-nav" aria-label={t.nav.menu} onMouseOver={navOver} onMouseLeave={navLeave}>
            <span ref={indRef} className="tb-ind" aria-hidden="true" />
            {links.map(([id, label]) => (
              <a key={id} data-id={id} href={link(id)} aria-label={label} aria-current={active === id ? 'location' : undefined}
                 onClick={press} onFocus={(e) => moveTo(e.currentTarget)} onBlur={navLeave}>{roll(label)}</a>
            ))}
          </nav>
        ) : (
          <a href={`/${lang}/#work`} className="tb-back">
            <span aria-hidden="true">{ar ? '→' : '←'}</span> {title ? `${t.nav.back} · ${title}` : t.nav.back}
          </a>
        )}

        <div className="tb-tools">
          {/* Both languages shown, the current one lit; only the link to the
              other one carries a name. */}
          <span className="tb-extra">
          <div className="lang-seg">
            <span className={`lang-on${lang === 'en' ? ' lat' : ''}`} aria-hidden="true">{lang === 'en' ? 'EN' : 'ع'}</span>
            <a href={`/${o}${path}`} className={`lang-off${o === 'en' ? ' lat' : ''}`} hrefLang={o} lang={o}>
              <span aria-hidden="true">{o === 'en' ? 'EN' : 'ع'}</span><span className="sr-only">{o === 'en' ? 'English' : 'العربية'}</span>
            </a>
          </div>
          <ThemeToggle lang={lang} />
          </span>
          <a href={link('contact')} className="tb-cta" data-magnetic aria-label={t.nav.cta}>
            <span className="tb-cta-t">{roll(t.nav.cta)}</span>
            <span className="tb-cta-dot" aria-hidden="true">
              {[0, 1].map((k) => <svg key={k} width="18" height="18" viewBox="0 0 18 18"><path d="M2 9h13M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>)}
            </span>
          </a>
        </div>
      </header>
    </div>
    </>
  );
}

/* The name as a wordmark: two lines set to one width. In English the first
   name is heavy and the family name light and smaller; in Arabic a kashida
   stretches the first name to the length of the second. Hovering draws the
   marker under it. */
function Wordmark({ name, ar }) {
  const [first, ...rest] = name.split(' ');
  return (
    <span className="nmk">
      <span className="sr-only">{name}</span>
      <span className="nmk-1" aria-hidden="true">
        {ar ? <>{first.slice(0, -1)}{'\u200D'}<span className="nmk-k"><span>{'ـ'.repeat(12)}</span></span>{'\u200D'}{first.slice(-1)}</> : first}
      </span>
      <span className="nmk-2" aria-hidden="true">{rest.join(' ')}</span>
    </span>
  );
}

/* The mark. A and H sharing a stem -- the A's right leg is the H's left --
   and the bar that joins them is an orange check mark: the name, and a
   passing test for the way the work is held up. It is whole from the first
   frame (without its check it reads "AI"); on hover the check is ticked. The same geometry as /favicon.svg, so the
   tab and the page carry one mark, and it inverts with the theme through the
   ink and paper tokens. Still for reduced motion. */
export function Logo({ size = 34 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" className="logo-bg" />
      <path className="logo-a" d="M12 50 L27 14 V50 M52 14 V50" pathLength="1" />
      <path className="logo-check" d="M18 36 L25 42 L52 24" pathLength="1" />
    </svg>
  );
}

/* The phone's one bar. On a phone the header at the top and the tab row at
   the bottom were two bars doing one job; this is both, at the bottom where
   the thumb is. Closed it is an island: the mark (back to the top), where
   the reader is in the page, and the menu. Its lower edge fills as the page
   is read. Open, the same island grows upward into a sheet: every section,
   the language, the theme, and the one action -- start a project. It closes
   on a link, on Escape, on the dimmed page behind it, or on its own button.
   CSS alone moves it, so it costs a phone nothing. */
export function Dock({ lang, home = false, path = '/', chapters = null, title = null }) {
  const t = T[lang];
  const ar = lang === 'ar';
  const o = other(lang);
  const [active, setActive] = useState('home');
  const [chap, setChap] = useState(-1);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const sheet = useRef(null);
  const items = [
    ['home', t.nav.home, 'home'],
    ['work', t.nav.work, 'layout'],
    ['services', t.nav.services, 'layers'],
    ['problems', t.nav.proof, 'check'],
    ['process', t.nav.process, 'list'],
    ['about', t.nav.about, 'user'],
    ['contact', t.nav.contact, 'send'],
  ];
  // Every watched section is named by the item it belongs to.
  const owner = { proof: 'problems', rules: 'process', skills: 'process', together: 'contact' };
  const link = (id) => (home ? `#${id}` : `/${lang}/#${id}`);
  const here = items.find(([id]) => id === active) || items[0];
  const num = String(items.indexOf(here) + 1).padStart(2, '0');

  // On a case page the bar names the chapter in view, not the owner's name.
  useEffect(() => {
    if (home || !chapters?.length) return;
    const secs = chapters.map((c) => document.getElementById(c.id));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setChap(secs.indexOf(e.target)); });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secs.forEach((x) => x && io.observe(x));
    return () => io.disconnect();
  }, [home, chapters]);

  useEffect(() => {
    if (!home) return;
    const ids = ['home', 'work', 'services', 'problems', 'proof', 'rules', 'skills', 'process', 'about', 'together', 'contact'];
    const secs = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((x, y) => y.intersectionRatio - x.intersectionRatio)[0];
        if (v) setActive(owner[v.target.id] || v.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5] }
    );
    secs.forEach((x) => io.observe(x));
    // Slip away while the keyboard is up (a focused field).
    const onFocus = () => setHidden(!!document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && !sheet.current?.contains(document.activeElement));
    const onOut = () => setTimeout(onFocus, 50);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('focusout', onOut);
    return () => { io.disconnect(); document.removeEventListener('focusin', onFocus); document.removeEventListener('focusout', onOut); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [home]);

  // Open: Escape closes, focus goes into the sheet and comes back to the
  // button after, and the page under it does not scroll.
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', key);
    document.documentElement.classList.add('isl-open');
    sheet.current?.querySelector('a,button')?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('keydown', key);
      document.documentElement.classList.remove('isl-open');
      btn.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button type="button" className={`isl-shade md:hidden${open ? ' is-on' : ''}`} aria-hidden="true" tabIndex={-1} onClick={() => setOpen(false)} />
      <nav className={`isl md:hidden${open ? ' is-open' : ''}${hidden ? ' is-hidden' : ''}`} aria-label={t.nav.menu} data-progress>
        <div className="isl-sheet" id="isl-sheet" ref={sheet} inert={!open ? '' : undefined}>
          <div className="isl-sheet-in">
            <ul className="isl-links">
              {items.map(([id, label, icon], i) => (
                <li key={id}>
                  <a href={link(id)} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined} style={{ '--i': i }}>
                    <span className="isl-n lat">{String(i + 1).padStart(2, '0')}</span>
                    <span className="isl-l">{label}</span>
                    <Icon name={icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="isl-tools">
              <div className="lang-seg">
                <span className={`lang-on${lang === 'en' ? ' lat' : ''}`} aria-hidden="true">{lang === 'en' ? 'EN' : 'ع'}</span>
                <a href={`/${o}${path}`} className={`lang-off${o === 'en' ? ' lat' : ''}`} hrefLang={o} lang={o}>
                  <span aria-hidden="true">{o === 'en' ? 'EN' : 'ع'}</span><span className="sr-only">{o === 'en' ? 'English' : 'العربية'}</span>
                </a>
              </div>
              <ThemeToggle lang={lang} />
              <a href={link('contact')} className="isl-cta" onClick={() => setOpen(false)}>{t.nav.cta}<Icon name={ar ? 'arrowLeft' : 'arrowRight'} size={16} /></a>
            </div>
          </div>
        </div>

        <div className="isl-bar">
          <a href={home ? '#home' : `/${lang}/`} className="isl-mark" aria-label={home ? t.nav.home : PROFILE.name[lang]} onClick={() => setOpen(false)}>
            <Logo size={34} />
          </a>
          <button type="button" className="isl-here" onClick={() => setOpen((v) => !v)} aria-hidden="true" tabIndex={-1}>
            <span className="isl-here-n lat">{home ? num : String(chap + 1).padStart(2, '0')}</span>
            <span className="isl-here-l" key={home ? here[0] : chap}>{home ? here[1] : chapters?.[chap]?.name || title || PROFILE.name[lang]}</span>
          </button>
          <button type="button" ref={btn} className="isl-menu" onClick={() => setOpen((v) => !v)}
            aria-expanded={open} aria-controls="isl-sheet" aria-label={open ? (ar ? 'إغلاق القائمة' : 'Close menu') : t.nav.menu}>
            <span className="isl-burger" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
        <span className="isl-prog" aria-hidden="true" />
      </nav>
    </>
  );
}


/* Contact form. With NEXT_PUBLIC_WEB3FORMS_KEY set it posts to Web3Forms and
   the message lands in the inbox; without a key it falls back to composing a
   mailto: link. Topic chips prefill the message so nobody faces an empty box. */
/* Which service receives the message. One variable swaps providers, because
   availability is a network fact, not a code choice: Web3Forms sits behind a
   Cloudflare edge that blocks some networks outright, and a portfolio whose
   contact form fails for the owner's own country is worse than no form.

   The payload carries the field names of every supported provider at once —
   they each read the ones they know and pass the rest through into the email,
   so no per-provider branching is needed. */
const W3F_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT
  || (W3F_KEY ? 'https://api.web3forms.com/submit' : '');

export function ContactForm({ lang, to }) {
  const f = T[lang].contact.form;
  const NL = String.fromCharCode(10);
  const [v, setV] = useState({ name: '', email: '', msg: '' });
  const [topics, setTopics] = useState([]);
  const [state, setState] = useState('idle'); // idle | sending | sent | failed
  const [gotcha, setGotcha] = useState('');   // honeypot: bots fill it, people never see it
  const [touched, setTouched] = useState({});  // fields the visitor has left once
  const [custom, setCustom] = useState([]);    // topics the visitor typed themselves
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  const otherRef = useRef(null);
  const [shake, setShake] = useState(false);
  const MIN = 20;

  // One rule per field. Errors show only after a field is left, or on submit.
  const check = (k, val) => {
    const x = (val ?? v[k]).trim();
    if (k === 'name') return x.length >= 2 ? '' : f.errors.name;
    if (k === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x) ? '' : f.errors.email;
    if (k === 'msg') return x.length >= MIN ? '' : f.errors.msg;
    return '';
  };
  const errors = { name: check('name'), email: check('email'), msg: check('msg') };
  const show = (k) => touched[k] && errors[k];
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const left = Math.max(0, MIN - v.msg.trim().length);
  const anyShown = Object.keys(touched).some((k) => touched[k] && errors[k]);

  const subjectLine = () => `${topics.length ? topics.join(' · ') + ' — ' : ''}${v.name || ''}`;
  const openMail = () => {
    const subject = encodeURIComponent(subjectLine());
    const body = encodeURIComponent([v.msg, '', v.name, v.email].join(NL));
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  /* What reaches the inbox. Each provider turns every field it does not
     know into a row of the email, so only the four a reader needs are sent
     as fields -- name, email, project, message, in that order and named in
     Arabic, the language Ahmed reads them in -- and everything else goes in
     the provider's own keys, which it uses and does not print. Replying
     goes straight to the visitor. */
  const isW3F = !ENDPOINT || ENDPOINT.includes('web3forms');
  const payload = () => {
    const subject = `رسالة جديدة من موقعك: ${subjectLine()}`;
    const fields = {
      'الاسم': v.name,
      'البريد': v.email,
      'نوع المشروع': topics.join('، ') || 'لم يُحدَّد',
      'الرسالة': v.msg,
    };
    return isW3F
      ? { access_key: W3F_KEY, subject, from_name: `${v.name} · من موقعك`, replyto: v.email, ...fields }
      : { _subject: subject, _replyto: v.email, _template: 'table', _captcha: 'false', ...fields };
  };

  const submit = async (e) => {
    e.preventDefault();
    if (gotcha) return;                      // a bot filled the hidden field
    const bad = ['name', 'email', 'msg'].filter((k) => errors[k]);
    if (bad.length) {
      setTouched({ name: true, email: true, msg: true });
      setShake(true); setTimeout(() => setShake(false), 550);
      e.currentTarget.querySelector(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    if (!ENDPOINT) return openMail();
    setState('sending');
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload()),
      });
      const data = await r.json().catch(() => null);
      // Providers disagree on the success flag: Web3Forms sends `success:
      // true`, FormSubmit sends `success: "true"`. Only that counts as sent: a
      // 200 that is not their JSON (a challenge page, a captive portal) is a
      // failure, so the visitor is never told a message went that did not.
      if (!r.ok || !data || (data.success !== true && data.success !== 'true')) throw new Error(data?.message || r.statusText);
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  const reset = () => { setV({ name: '', email: '', msg: '' }); setTopics([]); setState('idle'); };
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const known = (l) => [...f.topics, ...custom].some((t) => l === `• ${t}`);
  const toggle = (tp) => {
    const next = topics.includes(tp) ? topics.filter((x) => x !== tp) : [...topics, tp];
    setTopics(next);
    // Keep the message in step: one bullet per chosen topic, the visitor's
    // own text untouched.
    setV((s) => {
      const own = s.msg.split(NL).filter((l) => !known(l)).join(NL).replace(/^\s+/, '');
      const head = next.map((t) => `• ${t}`).join(NL);
      return { ...s, msg: head && own ? `${head}${NL}${NL}${own}` : head || own };
    });
  };
  // A typed topic becomes a selected chip; removing it un-selects it too.
  const addCustom = () => {
    const x = draft.trim().replace(/\s+/g, ' ').slice(0, 40);
    setDraft(''); setAdding(false);
    if (!x || [...f.topics, ...custom].some((t) => t.toLowerCase() === x.toLowerCase())) { if (x) toggle(x); return; }
    setCustom((c) => [...c, x]);
    toggle(x);
  };
  const removeCustom = (x) => { setCustom((c) => c.filter((t) => t !== x)); if (topics.includes(x)) toggle(x); };
  useEffect(() => { if (adding) otherRef.current?.focus(); }, [adding]);

  if (state === 'sent') {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-[var(--r-card)] border p-8 text-center"
           style={{ borderColor: 'var(--line)', background: 'var(--card-2)' }} role="status" aria-live="polite">
        <span className="on-accent grid h-16 w-16 place-items-center rounded-full">
          <Icon name="check" size={28} />
        </span>
        <p className="mt-5 text-[22px] font-bold">{f.sentH}</p>
        <p className="mt-2 max-w-[38ch] text-[15px] leading-[1.8]" style={{ color: 'var(--ink-2)' }}>{f.sentB}</p>
        <button type="button" onClick={reset} className="btn btn-ghost mt-6" style={{ padding: '10px 18px', fontSize: 13.5 }}>{f.again}</button>
      </div>
    );
  }

  const busy = state === 'sending';
  return (
    <form onSubmit={submit} noValidate className={`flex h-full flex-col gap-3${shake ? ' shake' : ''}`} aria-busy={busy}>
      <p className="freq-note"><span aria-hidden="true">* </span>{f.required}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {[['name', 'text', f.name, 'name', undefined], ['email', 'email', f.email, 'email', 'ltr']].map(([k, type, label, ac, dir]) => {
          const bad = !!show(k);
          const ok = touched[k] && !errors[k] && v[k];
          return (
            <div key={k}>
              <label className="flabel" htmlFor={`f-${k}`}>{label}<span className="freq" aria-hidden="true"> *</span></label>
              <div className="fwrap" dir={dir}>
                <input id={`f-${k}`} name={k} className="field" type={type} value={v[k]} onChange={set(k)} onBlur={blur(k)}
                       autoComplete={ac} dir={dir} disabled={busy} required aria-required="true"
                       aria-invalid={bad || undefined} aria-describedby={bad ? `err-${k}` : undefined} />
                {(bad || ok) && <span className={`fmark ${bad ? 'bad' : 'ok'}`} aria-hidden="true"><Icon name={bad ? 'x' : 'check'} size={12} /></span>}
              </div>
              {bad && <p id={`err-${k}`} className="ferr" role="alert"><Icon name="alert" size={13} className="mt-0.5 shrink-0" />{errors[k]}</p>}
            </div>
          );
        })}
      </div>
      {/* Honeypot: off-screen, tab-skipped, never announced. */}
      <input type="text" name="botcheck" value={gotcha} onChange={(e) => setGotcha(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
             style={{ position: 'absolute', top: 0, insetInlineStart: 0, width: 1, height: 1, opacity: 0, overflow: 'hidden', clipPath: 'inset(50%)', pointerEvents: 'none' }} />

      <div>
        <p className="mb-2 text-[12.5px] font-bold" style={{ color: 'var(--ink-3)' }}>{f.topicsLabel}</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label={f.topicsLabel}>
          {f.topics.map((tp) => {
            const on = topics.includes(tp);
            return (
              <button key={tp} type="button" onClick={() => toggle(tp)} aria-pressed={on} disabled={busy}
                      className={`chip transition-all${on ? ' on-accent' : ''}`}
                      style={on ? { borderColor: 'transparent' } : undefined}>
                {on && <Icon name="check" size={12} />}{tp}
              </button>
            );
          })}
          {custom.map((tp) => (
            <span key={tp} className="chip on-accent" aria-pressed="true" style={{ borderColor: 'transparent' }}>
              <Icon name="check" size={12} />{tp}
              <button type="button" className="chip-x" onClick={() => removeCustom(tp)} aria-label={`${f.remove}: ${tp}`} disabled={busy}>
                <Icon name="x" size={10} />
              </button>
            </span>
          ))}
          {adding ? (
            <span className="chip-in">
              <input ref={otherRef} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={f.otherPh} aria-label={f.otherPh} maxLength={40}
                     onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCustom(); } if (e.key === 'Escape') { setDraft(''); setAdding(false); } }}
                     onBlur={() => (draft.trim() ? addCustom() : setAdding(false))} />
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={addCustom} disabled={!draft.trim()} aria-label={f.otherAdd}>
                <Icon name="check" size={12} />
              </button>
            </span>
          ) : (
            <button type="button" className="chip chip-add" onClick={() => setAdding(true)} disabled={busy}>
              <Icon name="plus" size={12} />{f.other}
            </button>
          )}
        </div>
      </div>

      {/* A fixed, honest size: it used to stretch to the height of the column
          beside it, and a box that large reads as homework. */}
      <div className="flex flex-col">
        <label className="flabel" htmlFor="f-msg">{f.msg}<span className="freq" aria-hidden="true"> *</span></label>
        <textarea id="f-msg" name="msg" rows={6} className="field min-h-[150px] resize-y" value={v.msg} onChange={set('msg')} onBlur={blur('msg')}
                  disabled={busy} required aria-required="true" aria-invalid={!!show('msg') || undefined} aria-describedby="msg-hint" />
        {show('msg')
          ? <p id="msg-hint" className="ferr" role="alert"><Icon name="alert" size={13} className="mt-0.5 shrink-0" />{errors.msg} <span className="lat">({f.moreChars.replace('{n}', left)})</span></p>
          : <p id="msg-hint" className={`fhint${left === 0 ? ' ok' : ''}`}>
              {left === 0 ? <><Icon name="check" size={12} />{f.enough}</> : (v.msg ? f.moreChars : f.minChars).replace('{n}', left || MIN)}
            </p>}
      </div>

      {state === 'failed' && (
        <div className="rounded-[var(--r-ctl)] border px-4 py-3" role="alert"
             style={{ borderColor: 'color-mix(in srgb, #E11D48 40%, transparent)', background: 'color-mix(in srgb, #E11D48 8%, transparent)' }}>
          <p className="text-[13.5px] font-bold">
            {f.failed} <a href={`mailto:${to}`} className="lat underline">{to}</a>
          </p>
          {/* Nothing the visitor wrote is lost: this hands the whole message to
              their mail app, so a blocked request still reaches the inbox. */}
          <button type="button" onClick={openMail} className="btn btn-ghost mt-3" style={{ padding: '9px 16px', fontSize: 13 }}>
            <Icon name="mail" size={14} /> {f.openMailBtn}
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12.5px]" style={{ color: anyShown ? 'var(--bad)' : 'var(--ink-3)' }}>
          {anyShown ? f.fix : (ENDPOINT ? f.secure : f.hint)}
        </p>
        <button type="submit" className="btn btn-primary" disabled={busy} style={busy ? { opacity: .7 } : undefined}>
          {busy ? f.sending : f.send} <Icon name="send" size={15} />
        </button>
      </div>

      <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1.5 border-t pt-3 text-[12.5px] font-bold" style={{ borderColor: 'var(--line)', color: 'var(--ink-2)' }}>
        {f.trust.map((x) => (
          <li key={x} className="inline-flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}><Icon name="check" size={10} /></span>{x}
          </li>
        ))}
      </ul>
    </form>
  );
}

export function BackToTop({ lang }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={T[lang].top}
      className="glass to-top fixed z-40 grid h-11 w-11 place-items-center transition-all"
      style={{
        insetInlineEnd: 20,
        opacity: show ? 1 : 0, transform: show ? 'none' : 'translateY(12px)', pointerEvents: show ? 'auto' : 'none',
      }}
    >
      <Icon name="arrowUp" size={17} />
    </button>
  );
}

/* The time in Gaza and its offset, read from the time-zone database (Asia/Gaza) in the
   visitor's browser. Gaza changes its UTC offset with daylight
   saving, so a written offset would be wrong for half the year. Nothing is
   shown until it is known (the page is prebuilt, so the build's clock would
   be stale). */
const TZ = 'Asia/Gaza';
export function GazaTime({ label }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'shortOffset' }).formatToParts(new Date());
      const get = (k) => parts.find((x) => x.type === k)?.value || '';
      setNow(`${get('hour')}:${get('minute')} · ${get('timeZoneName')}`);
    };
    read();
    const id = setInterval(read, 30000);
    return () => clearInterval(id);
  }, []);
  if (!now) return null;
  return <li><span className="sr-only">{label}: </span><span className="lat">{now}</span></li>;
}

export function Footer({ lang, links, home = false }) {
  const t = T[lang];
  const f = t.foot;
  const ar = lang === 'ar';
  const root = useRef(null);
  const link = (id) => (home ? `#${id}` : `/${lang}/#${id}`);
  const nav = [['work', t.nav.work], ['services', t.nav.services], ['problems', t.nav.proof], ['process', t.nav.process], ['about', t.nav.about], ['contact', t.nav.contact]];
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(links.email); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${links.email}`; }
  };
  const channels = links ? [
    ['whatsapp', ar ? 'واتساب' : 'WhatsApp', links.whatsapp],
    ['linkedin', ar ? 'لينكد إن' : 'LinkedIn', links.linkedin],
    ['github', 'GitHub', links.github],
  ] : [];
  const roll = (label) => <span className="roll" aria-hidden="true"><span className="roll-in" data-t={label}>{label}</span></span>;

  // The name at the foot, in pieces GSAP can move: letters in English, words
  // in Arabic, where a span between two letters would break the join.
  const name = PROFILE.name[lang];
  const units = ar ? name.split(' ') : [...name];

  /* The footer's motion. As the page reaches its end the giant name rises
     out of the page edge piece by piece, from the middle outwards, tied to
     the scroll; the columns above it come up from behind. The name is set in
     the headline faces (Bricolage, Kufam) and breathes on their weight axis:
     a wave from the middle outwards when it comes into view, again every few
     seconds while it stays. A mouse over it lifts and thins the pieces
     nearest to it, and throws off small icons of the work -- a table, code, a
     screen, a shield, a tick -- in the site's colours, which rise, turn and
     fade. Each piece keeps the width it was set at, so the name never
     shifts. Off on a phone, for reduced motion and, for the pointer, for
     touch. */
  useEffect(() => {
    let mm, gone = false;
    if (!motionWanted()) return;
    const cancel = whenIdle(async () => {
      const { gsap, ScrollTrigger } = await loadMotion();
      if (gone || !root.current) return;
      const el = root.current;
      const mark = el.querySelector('.foot-mark');
      const parts = Array.from(mark.querySelectorAll('.fm-u'));
      mm = gsap.matchMedia();
      mm.add({ motion: '(prefers-reduced-motion: no-preference)', pointer: '(hover: hover) and (pointer: fine)' }, (ctx) => {
        const { motion, pointer } = ctx.conditions;
        if (!motion) return;
        gsap.fromTo(parts, { yPercent: 105 }, {
          yPercent: 0, ease: 'none', stagger: { each: 0.04, from: 'center' },
          scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
        });
        gsap.from(el.querySelector('.foot-in'), {
          y: 70, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: true },
        });

        // Weight, on the face's own axis: full at rest, thinner when touched.
        const FULL = 700, THIN = ar ? 420 : 320;
        const lock = () => parts.forEach((u) => { u.style.width = ''; u.style.width = `${u.getBoundingClientRect().width}px`; });
        const breathe = () => gsap.to(parts, {
          '--w': THIN, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1,
          stagger: { each: ar ? 0.12 : 0.045, from: 'center' }, overwrite: 'auto',
        });
        let again;
        const loop = () => { breathe(); again = gsap.delayedCall(6, loop); };
        document.fonts.load(`${FULL} 1em '${ar ? 'AlexAr' : 'Bricolage'}'`, name).then(() => { if (!gone) lock(); });
        const seen = ScrollTrigger.create({
          trigger: mark, start: 'top 85%', end: 'bottom top',
          onToggle: (self) => { again?.kill(); if (self.isActive) loop(); },
        });

        if (!pointer) return () => { seen.kill(); again?.kill(); };
        const lift = parts.map((u) => gsap.quickTo(u, 'y', { duration: 0.5, ease: 'power3' }));
        const thin = parts.map((u) => gsap.quickTo(u, '--w', { duration: 0.5, ease: 'power3' }));

        // The sparks: one small icon every few frames of movement, from where
        // the pointer is, at most a handful alive at once.
        const layer = el.querySelector('.fm-sparks');
        const KINDS = ['database', 'code', 'layout', 'shield', 'check', 'layers'];
        const HUES = ['var(--h-db)', 'var(--h-api)', 'var(--h-ui)', 'var(--h-test)', 'var(--h-sec)', 'var(--accent)'];
        const rand = gsap.utils.random;
        let last = 0, lx = 0, ly = 0, alive = 0;
        const spark = (x, y) => {
          if (alive > 14) return;
          const box = layer.getBoundingClientRect();
          const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('viewBox', '0 0 24 24');
          svg.setAttribute('class', 'fm-spark');
          svg.innerHTML = `<path d="${ICON_PATHS[kind]}"/>`;
          const s = rand(22, 36);
          svg.style.cssText = `left:${x - box.left - s / 2}px;top:${y - box.top - s / 2}px;width:${s}px;height:${s}px;color:${HUES[Math.floor(Math.random() * HUES.length)]}`;
          layer.append(svg);
          alive += 1;
          gsap.timeline({ onComplete: () => { svg.remove(); alive -= 1; } })
            .fromTo(svg, { scale: 0.3, autoAlpha: 0, rotation: rand(-30, 30) }, { scale: 1, autoAlpha: 1, duration: 0.25, ease: 'back.out(3)' })
            .to(svg, { y: rand(-140, -70), x: rand(-60, 60), rotation: `+=${rand(-90, 90)}`, duration: 1.1, ease: 'power2.out' }, 0.05)
            .to(svg, { autoAlpha: 0, scale: 0.6, duration: 0.45, ease: 'power1.in' }, 0.7);
        };

        const move = (e) => {
          const size = parseFloat(getComputedStyle(mark).fontSize) || 120;
          parts.forEach((u, k) => {
            const r = u.getBoundingClientRect();
            const f = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / (size * 1.6));
            lift[k](-f * size * 0.22);
            thin[k](FULL - (FULL - THIN) * f);
          });
          const now = performance.now();
          if (now - last > 90 && Math.hypot(e.clientX - lx, e.clientY - ly) > 24) {
            last = now; lx = e.clientX; ly = e.clientY;
            spark(e.clientX, e.clientY);
          }
        };
        const rest = () => { lift.forEach((q) => q(0)); thin.forEach((q) => q(FULL)); };
        mark.addEventListener('pointermove', move);
        mark.addEventListener('pointerleave', rest);
        return () => {
          mark.removeEventListener('pointermove', move); mark.removeEventListener('pointerleave', rest);
          seen.kill(); again?.kill(); layer.replaceChildren();
        };
      });
    });
    return () => { gone = true; cancel(); mm?.revert(); };
  }, [lang]);

  return (
    <footer className="foot" ref={root}>
      <div className="wrap foot-in">
        {/* The last thing the page says, and the one way to answer it. */}
        <div className="foot-cta">
          <p className="foot-ask">{f.ask}</p>
          {links && (
            <a href={`mailto:${links.email}`} className="foot-big" data-magnetic aria-label={f.write}>
              {roll(f.write)}
              <span className="foot-big-dot" aria-hidden="true"><Icon name={ar ? 'arrowLeft' : 'arrowRight'} size={18} /></span>
            </a>
          )}
        </div>

        {/* Four columns a visitor scans in the order they need them: who this
            is, where to go, how to reach him, and whether he is free. */}
        <div className="foot-grid">
          <div>
            <p className="foot-name">{PROFILE.name[lang]}</p>
            <p className="foot-role">{t.about.role}</p>
            <p className="foot-line">{f.line}</p>
          </div>
          <nav aria-label={f.nav}>
            <p className="foot-h">{f.nav}</p>
            <ul className="foot-list">
              {nav.map(([id, label]) => <li key={id}><a href={link(id)} aria-label={label}>{roll(label)}</a></li>)}
            </ul>
          </nav>
          <div>
            <p className="foot-h">{f.contact}</p>
            <ul className="foot-list">
              {links && (
                <li className="foot-mail">
                  <a href={`mailto:${links.email}`} className="lat">{links.email}</a>
                  <button type="button" onClick={copy} className={`foot-copy${copied ? ' is-done' : ''}`} aria-live="polite">{copied ? f.copied : f.copy}</button>
                </li>
              )}
              {channels.map(([key, label, href]) => (
                <li key={key}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="foot-ch" style={{ '--b': `var(--brand-${key})` }}><BrandIcon name={key} size={17} />{roll(label)} <span className="foot-arr" aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="foot-h">{f.status}</p>
            <ul className="foot-list foot-status">
              <li><span className="foot-dot" aria-hidden="true" />{t.hero.status}</li>
              <li>{PROFILE.location[lang]}</li>
              <GazaTime label={f.time} />
            </ul>
          </div>
        </div>
      </div>

      {/* The name set as a signature across the full width, rising out of
          the page edge. Decorative: the same name is in the first column as
          text, so screen readers hear it once. */}
      <div className="fm-sparks" aria-hidden="true" />
      <p className="foot-mark" aria-hidden="true">
        {units.map((u, k) => (
          <span key={k} className={`fm-u${u === ' ' ? ' is-space' : ''}`}>{u === ' ' ? ' ' : u}{ar && k < units.length - 1 ? ' ' : ''}</span>
        ))}
      </p>

      <div className="wrap">
        <div className="foot-base-row">
          <p className="lat">© {new Date().getFullYear()} Ahmed Al-Hawajri</p>
          <p>{t.footer}</p>
        </div>
      </div>
    </footer>
  );
}
