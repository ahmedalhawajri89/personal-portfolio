import '../styles/globals.css';

export const metadata = {
  title: '404 · Ahmed Al-Hawajri',
  description: 'This page does not exist. The work is one click away.',
};

/* The one page for any address the site does not have. It skips the site's
   layouts, so it sets the saved theme itself and carries both languages:
   the visitor's language is not known here. Same paper as the site: the
   dot grid, ink edges, the marker under the number. */
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}" }} />
      </head>
      <body>
        <main className="nf">
          <p className="nf-path">~/ahmedalhawajri<span>/this-page</span> <b>→ 404</b></p>
          <h1 className="nf-n"><span>404</span></h1>
          <p className="nf-say">This page doesn’t exist, or it moved. The work is one click away.</p>
          <p className="nf-say nf-ar" lang="ar" dir="rtl">هذه الصفحة غير موجودة، أو انتقلت. الأعمال على بُعد نقرة.</p>
          <div className="nf-acts">
            <a className="btn btn-primary" href="/en/#work">See the work</a>
            <a className="btn btn-ghost" href="/ar/#work" lang="ar">شاهد الأعمال</a>
          </div>
        </main>
      </body>
    </html>
  );
}
