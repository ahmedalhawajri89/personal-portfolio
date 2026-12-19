import '../styles/globals.css';

export const metadata = {
  title: '404 · Ahmed Al-Hawajri',
  description: 'This page doesn’t exist. Go back to the work.',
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
          <p className="nf-say">This page doesn’t exist, or it has moved. You can go back to the work from here.</p>
          <p className="nf-say nf-ar" lang="ar" dir="rtl">هذه الصفحة غير موجودة، أو نُقلت إلى مكان آخر. تستطيع العودة إلى الأعمال من هنا.</p>
          <div className="nf-acts">
            <a className="btn btn-primary" href="/en/#work">See the work</a>
            <a className="btn btn-ghost" href="/ar/#work" lang="ar">شاهد الأعمال</a>
          </div>
        </main>
      </body>
    </html>
  );
}
