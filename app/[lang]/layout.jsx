import { SITE } from '../../lib/site.mjs';
import '../../styles/globals.css';
import { LANGS, T } from '../../lib/i18n';
import { PROFILE } from '../../content/projects';

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

// Anything that is not a known language (e.g. the browser's automatic
// /favicon.ico request) gets a plain 404 instead of a 500 under `output: export`.
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const ar = lang === 'ar';
  const title = ar
    ? 'أحمد الحواجري · مطوّر Laravel وPHP'
    : 'Ahmed Al-Hawajri · Laravel & PHP Developer';
  const description = ar
    ? 'مطوّر Laravel وPHP من غزة. أبني أنظمة حجز ومتاجر إلكترونية ولوحات تحكم بالعربية والإنجليزية، بـ Laravel وMySQL وVue 3، مع اختبارات آلية للقواعد المهمة.'
    : 'Laravel & PHP developer from Gaza. I build booking systems, online stores and admin dashboards in Arabic and English, with Laravel, MySQL and Vue 3, and automated tests for the rules that matter.';
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    authors: [{ name: 'Ahmed Al-Hawajri' }],
    alternates: {
      canonical: `${SITE}/${lang}/`,
      // x-default names the language the bare origin serves, so a crawler that
      // matches neither ar nor en lands where a human landing on `/` would.
      languages: { ar: `${SITE}/ar/`, en: `${SITE}/en/`, 'x-default': `${SITE}/en/` },
    },
    openGraph: {
      type: 'website',
      siteName: 'Ahmed Al-Hawajri',
      locale: ar ? 'ar_PS' : 'en_US',
      title,
      description,
      url: `${SITE}/${lang}/`,
      // The card a shared link shows, one per language.
      images: [{ url: ar ? '/og-ar.png' : '/og.png', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ar ? '/og-ar.png' : '/og.png'] },
    icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '32x32' }] },
  };
}

// Runs before first paint: no flash of the wrong theme, and the reveal class
// is only armed when JS is actually alive. Dark is the default for a first
// visit -- the site is designed dark first, and the OS preference is not a
// statement about this page. Light is opt-in through the toggle, and once
// chosen it is remembered. The browser chrome follows the same choice, so a
// light-mode OS never frames a dark page in a light bar. The first home page
// of a visit opens behind the intro curtain (`intro`, components/Intro.jsx),
// once; a page reached through the page curtain opens with it still down
// (`curtain-in`, components/Curtain.jsx), or, after a change of language,
// with the bands of components/LangFx.jsx still closed (`lines:<pattern>`).
// A curtain page never runs the intro, and neither does a phone: there the
// curtain held the headline back for up to five seconds on a slow device,
// so a phone opens straight onto the page.
// It also fetches an image again when it fails, up to three times, and keeps
// the browser's broken-image icon out of sight meanwhile.
const BOOT = `(function(){try{
var d=localStorage.getItem('theme')==='dark';
document.documentElement.setAttribute('data-theme',d?'dark':'light');
var m=document.querySelector('meta[name=theme-color]');
if(m)m.setAttribute('content',d?'#0E0E0C':'#FFFFFF');
document.documentElement.classList.add('js');
if(location.hash)document.documentElement.classList.add('cv-off');
var c=sessionStorage.getItem('curtain');if(c){sessionStorage.removeItem('curtain');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('curtain-in');if(c.indexOf('lines:')===0){document.documentElement.setAttribute('data-curtain','lines');document.documentElement.setAttribute('data-lfx',c.slice(6));}else if(location.pathname.indexOf('/work/')>-1&&!location.hash){document.documentElement.classList.add('from-card');setTimeout(function(){document.documentElement.classList.remove('curtain-in');},4000);}}}
if(!location.hash&&!document.documentElement.classList.contains('curtain-in')&&['/','/ar','/ar/','/en','/en/'].indexOf(location.pathname)>-1&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(min-width: 768px)').matches&&!sessionStorage.getItem('intro')){sessionStorage.setItem('intro','1');document.documentElement.classList.add('intro');}
}catch(e){}
var tries=new WeakMap();
addEventListener('error',function(e){var i=e.target;if(!i||i.tagName!=='IMG')return;var n=tries.get(i)||0;tries.set(i,n+1);i.setAttribute('data-retry','');if(n<3)setTimeout(function(){i.src=i.src;},[1200,4000,10000][n]);},true);
document.addEventListener('load',function(e){if(e.target.tagName==='IMG')e.target.removeAttribute('data-retry');},true);
})();`;

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const t = T[lang] || T.ar;
  return (
    <html lang={lang} dir={t.dir} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#FFFFFF" />
        {/* The two cuts every page paints with, for the language it is in.
            Arabic pages preload Alexandria, English pages preload Instrument Sans;
            preloading both would put the wrong script's 37KB ahead of the
            text actually on screen. Geist Mono is not preloaded: the only
            monospaced text above the fold is the runner, which starts later. */}
        {(lang === 'ar' ? ['alexandria-ar-var', 'alexandria-lat-var'] : ['bricolage-var', 'instrument-400', 'instrument-700']).map((f) => (
          <link key={f} rel="preload" as="font" type="font/woff2" href={`/fonts/${f}.woff2`} crossOrigin="anonymous" />
        ))}
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Ahmed Al-Hawajri',
              alternateName: 'أحمد الحواجري',
              jobTitle: 'Laravel & PHP Developer',
              url: SITE,
              address: { '@type': 'PostalAddress', addressLocality: 'Gaza', addressCountry: 'PS' },
              knowsLanguage: ['ar', 'en'],
              knowsAbout: ['Laravel', 'PHP', 'Vue.js', 'MySQL', 'REST APIs', 'Automated testing', 'RTL interfaces'],
              sameAs: [PROFILE.links.github, PROFILE.links.linkedin],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
