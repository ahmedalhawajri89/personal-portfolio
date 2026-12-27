'use client';

import { useEffect, useRef, useState } from 'react';
import { loadMotion, MOTION_OK, POINTER_OK, motionWanted } from '../lib/motion';
import Icon from './Icons';

/* The opening, person first. On one side who he is: a printed name plate
   with his portrait, whose name rolls over into its other script (once by
   itself on a desktop, then under a mouse or a tap), the headline -- what he is
   and where from, the place under a marker stroke -- a line on what he
   builds, and two doors. On the other his work as it is: a real dashboard
   in a browser window, a real admin on a phone, and the facts that hold
   them up floating around them.

   On a desktop the pieces assemble, then float each on its own rhythm,
   move by their depth under a mouse and come apart as the page scrolls.
   On a phone, or for reduced motion, it is the same picture, still. */

export default function Hero({ rtl, who, who2, line1, pre, mark, lede, cta1, cta2, scroll, status, tests = 0, chips = [], children }) {
  const root = useRef(null);
  const [other, setOther] = useState(false); // the plate shows the other script

  useEffect(() => {
    if (!motionWanted()) return;
    let gone = false, mm;
    const html = document.documentElement;
    const covered = () => html.classList.contains('intro') || html.classList.contains('curtain-in');

    (async () => {
      const { gsap } = await loadMotion();
      if (gone || !root.current) return;
      mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, pointer: POINTER_OK }, (ctx) => {
        const { motion, pointer } = ctx.conditions;
        if (!motion) return;
        const el = root.current;
        const q = (s) => el.querySelectorAll(s);
        const fl = [...q('[data-depth]')];
        const path = el.querySelector('.hr-mk path');
        const len = path.getTotalLength();
        const dir = rtl ? -1 : 1;

        const enter = () => gsap.timeline({ defaults: { ease: 'expo.out' } })
          .from(q('.hr-line > span'), { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.15)
          .from(el.querySelector('.hr-who'), { y: 16, opacity: 0, duration: 0.9 }, 0.1)
          .from(el.querySelector('.hr-face'), { clipPath: 'inset(100% 0 0 0)', duration: 1 }, 0.35)
          .add(() => setOther(true), 2.4)
          .add(() => setOther(false), 4.8)
          .fromTo(path, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.9)
          .from(q('.hr-reveal'), { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.7)
          .from(q('.hs'), { y: -90, rotate: (i) => [-9, 7, -6][i] * dir, opacity: 0, duration: 1.1, stagger: 0.16, ease: 'expo.out' }, 0.3)
          .from(q('.hs-code .ln'), { clipPath: 'inset(0 100% 0 0)', duration: 0.35, stagger: 0.09, ease: 'power2.out' }, 0.9)
          .add(countUp, 1.1)
          .from(q('.hr-chip, .hr-dot, .hs-req'), { scale: 0, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'back.out(1.8)' }, 1)
          .fromTo(el.querySelector('.hs-wire path'), { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 1.2)
          .add(() => { fl.forEach((f, i) => gsap.to(f, { y: `+=${6 + (i % 3) * 4}`, duration: 2.6 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 })); flow(); ticker(); });

        // The terminal counts the tests up to the real total.
        const sum = el.querySelector('.hs-sum b');
        const countUp = () => { const o = { v: 0 }; gsap.to(o, { v: tests, duration: 1.8, ease: 'power2.out', onUpdate: () => { sum.textContent = Math.round(o.v).toLocaleString('en-US'); } }); };

        // A request travels the wire: in at the API, through the code, into
        // the database, out through the tests; each sheet it reaches answers.
        const wire = el.querySelector('.hs-wire path'), pulse = el.querySelector('.hs-pulse');
        const stops = [[0.22, '.hs-code'], [0.45, '.hs-db'], [0.95, '.hs-term']];
        const flow = () => {
          const L = wire.getTotalLength(), box = el.querySelector('.hs-wire').viewBox.baseVal;
          const o = { t: 0 }, hit = new Set();
          gsap.timeline({ repeat: -1, repeatDelay: 0.9, onRepeat: () => hit.clear() })
            .set(pulse, { opacity: 1 })
            .to(o, { t: 1, duration: 3.2, ease: 'none', onUpdate: () => {
              const pt = wire.getPointAtLength(o.t * L);
              const x = (pt.x / box.width) * 100; pulse.style.left = `${rtl ? 100 - x : x}%`; pulse.style.top = `${(pt.y / box.height) * 100}%`;
              stops.forEach(([at, sel]) => { if (o.t >= at && !hit.has(sel)) { hit.add(sel); const c = el.querySelector(`${sel} .hs-card`); gsap.fromTo(c, { '--hs-lift': '6px' }, { '--hs-lift': '0px', duration: 0.6, ease: 'expo.out' }); } });
            } })
            .to(pulse, { opacity: 0, duration: 0.25 });
        };

        // New test lines keep arriving at the bottom of the terminal.
        const rows = el.querySelector('.hs-rows');
        const NAMES = ['an order cannot oversell stock', 'a guest cannot open the admin', 'VAT is added once, at checkout', 'a refund puts the stock back', 'two buyers, one last item', 'a booking cannot overlap', 'a company sees only its own data', 'a late payment raises a flag'];
        let n = 3;
        const ticker = () => gsap.delayedCall(1.4, function tick() {
          const r = document.createElement('p'); r.textContent = NAMES[n++ % NAMES.length]; rows.append(r);
          gsap.from(r, { y: 14, opacity: 0, duration: 0.45, ease: 'power3.out' });
          if (rows.children.length > 4) { const old = rows.firstElementChild; gsap.to(old, { height: 0, opacity: 0, duration: 0.35, onComplete: () => old.remove() }); }
          gsap.delayedCall(1.4, tick);
        });

        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        if (covered()) {
          gsap.set(q('.hr-reveal, .hr-line > span, .hr-art > *'), { opacity: 0 });
          const mo = new MutationObserver(() => {
            if (covered()) return;
            mo.disconnect();
            gsap.set(q('.hr-reveal, .hr-line > span, .hr-art > *'), { clearProps: 'opacity' });
            enter();
          });
          mo.observe(html, { attributes: true, attributeFilter: ['class'] });
          ctx.add(() => () => mo.disconnect());
        } else {
          enter();
        }

        // Scrolling on, the picture comes apart and the words lift away.
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.8 } })
          .to(el.querySelector('.hs-db'), { yPercent: -30, rotate: -6 * dir, ease: 'none' }, 0)
          .to(el.querySelector('.hs-code'), { yPercent: -14, rotate: 3 * dir, ease: 'none' }, 0)
          .to(el.querySelector('.hs-term'), { yPercent: -40, rotate: -5 * dir, ease: 'none' }, 0)
          .to(q('.hr-chip'), { yPercent: -160, ease: 'none', stagger: 0.05 }, 0)
          .to(el.querySelector('.hr-copy'), { yPercent: -16, opacity: 0, ease: 'none' }, 0);

        // A mouse moves each layer by its depth.
        let off = () => {};
        if (pointer) {
          const movers = fl.map((f) => ({ d: +f.dataset.depth, x: gsap.quickTo(f, 'x', { duration: 1, ease: 'power3' }) }));
          const move = (e) => { const dx = e.clientX / innerWidth - 0.5; movers.forEach((m) => m.x(dx * -m.d * 1.6)); };
          window.addEventListener('pointermove', move, { passive: true });
          off = () => window.removeEventListener('pointermove', move);
        }
        return () => off();
      });
    })();
    return () => { gone = true; mm?.revert(); };
  }, [rtl, tests]);

  return (
    <div className="hr" ref={root}>
      <div className="hr-copy">
        {status && <p className="hr-status hr-mono"><i aria-hidden="true" />{status}</p>}
        <p
          className={`hr-who${other ? ' is-other' : ''}`}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOther(true); }}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOther(false); }}
          onPointerUp={(e) => { if (e.pointerType !== 'mouse') setOther((v) => !v); }}
        >
          <span className="sr-only">{who}</span>
          <span className="hr-face" aria-hidden="true"><img src="/ahmed.webp" alt="" width="400" height="400" decoding="async" /></span>
          <span className="hr-names" aria-hidden="true">
            {[who, who2].map((n, i) => {
              const l = (i === 0) === !!rtl ? 'ar' : 'en';
              return (
                <span key={l} className={`hr-nm hr-nm-${i ? 'b' : 'a'}`} lang={l} dir={l === 'ar' ? 'rtl' : 'ltr'}>
                  {n.split(' ').map((w, k) => <span key={w} style={{ '--k': k }}>{w}</span>)}
                </span>
              );
            })}
          </span>
          <span className="hr-key" aria-hidden="true"><i>{rtl ? 'En' : 'ع'}</i><i>{rtl ? 'ع' : 'En'}</i></span>
        </p>
        <h1 className="hr-h" aria-label={`${line1} ${pre}${mark}`}>
          <span className="hr-line" aria-hidden="true"><span>{line1}</span></span>
          <span className="hr-line" aria-hidden="true"><span>{pre}<span className="hr-mk">{mark}<svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20 C 70 8, 150 26, 296 12" /></svg></span></span></span>
        </h1>
        <p className="hr-lede hr-mono hr-reveal">{lede}</p>
        <div className="hr-ctas hr-reveal">
          <a href="#work" className="btn btn-primary" data-magnetic>{cta1} <Icon name={rtl ? 'arrowLeft' : 'arrowRight'} size={16} /></a>
          <a href="#contact" className="btn btn-ghost">{cta2}</a>
          {children}
        </div>
      </div>

      <div className="hr-art" aria-hidden="true">
        <svg className="hs-wire" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M88 9 C 70 14, 66 30, 52 36 S 18 30, 22 18 C 26 8, 6 12, 8 30 S 30 66, 46 70 S 76 74, 80 86" /></svg>
        <span className="hs-pulse" />

        <div className="hr-fl hs hs-db" data-depth="10"><div className="hs-card">
          <div className="hs-strip"><span>database / schema</span><span>mysql</span></div>
          <div className="hs-body hs-erd">
            <div className="hs-tbl"><h5>orders</h5><p><b>id</b><i>bigint</i></p><p>user_id<i>fk</i></p><p>total<i>decimal</i></p><p>status<i>enum</i></p></div>
            <div className="hs-tbl"><h5>products</h5><p><b>id</b><i>bigint</i></p><p>stock<i>int</i></p><p>price<i>decimal</i></p></div>
            <svg viewBox="0 0 40 60"><path d="M0 18 C 20 18, 20 40, 40 40" /></svg>
          </div>
        </div></div>

        <div className="hr-fl hs hs-code" data-depth="16"><div className="hs-card">
          <div className="hs-strip"><span>OrderController.php</span><span>php</span></div>
          <div className="hs-body">
            <span className="ln"><i>12</i><em className="k">public function</em> <em className="f">store</em>(<em className="v">OrderRequest</em> $r)</span>
            <span className="ln"><i>13</i>{'{'}</span>
            <span className="ln"><i>14</i>  <em className="c">{'// stock and order, together or not at all'}</em></span>
            <span className="ln hs-hl"><i>15</i>  $order = <em className="v">DB</em>::<em className="f">transaction</em>(<em className="k">fn</em> () =&gt;</span>
            <span className="ln"><i>16</i>    <em className="v">PlaceOrder</em>::<em className="f">run</em>($r-&gt;<em className="f">validated</em>()));</span>
            <span className="ln"><i>17</i>  <em className="k">return</em> <em className="v">OrderResource</em>::<em className="f">make</em>($order);</span>
            <span className="ln"><i>18</i>{'}'}</span>
          </div>
        </div></div>

        <div className="hr-fl hs hs-term" data-depth="24"><div className="hs-card">
          <div className="hs-strip"><span>$ php artisan test</span><span>zsh</span></div>
          <div className="hs-body">
            <div className="hs-rows"><p>an order cannot oversell stock</p><p>a guest cannot open the admin</p><p>VAT is added once, at checkout</p></div>
            <div className="hs-sum"><u>PASS</u> Tests: <b>{tests.toLocaleString('en-US')}</b> passed</div>
          </div>
        </div></div>

        <div className="hr-fl hs-req" data-depth="30"><u>POST</u> /api/orders <b>201</b></div>
        {chips.map((c, i) => (
          <div key={c.k} className={`hr-fl hr-chip hr-chip-${c.k}`} data-depth={[34, 22][i] || 24}>
            <span className="hr-ic">{c.ic}</span><span><b>{c.b}</b> {c.t}</span>
          </div>
        ))}
        <span className="hr-fl hr-dot hr-d1" data-depth="40" /><span className="hr-fl hr-dot hr-d3" data-depth="28" />
      </div>

      <a href="#why" className="hr-scroll hr-mono" aria-hidden="true" tabIndex={-1}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4v16M5 13l7 7 7-7" /></svg>{scroll}
      </a>
    </div>
  );
}
