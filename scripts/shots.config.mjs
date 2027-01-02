// Every page of every project that gets photographed for the portfolio.
//
// A page is { key, path, ar, en, group, full?, mobile?, as?, prep? }:
//   key     file-name stem (unique within a project)
//   path    URL path on the project's dev server
//   ar/en   caption in each language
//   group   which part of the product this page belongs to (see GROUPS)
//   full    capture the full page (default: viewport only)
//   mobile  also capture at phone width
//   as      log in as this role first (see `roles`)
//   prep    async (page) => {} run after navigation, before the shot
//   animations  'allow' to photograph a page mid-animation (default: 'disabled')
//   hd      keep the desktop capture at 2400px wide instead of 1600 (a cover)
//
// A project may also give init: ({ role }) => {} — an init script run in
// every page of each role's browser context, before the site's own scripts —
// and afterLogin: async (page, base, locale) => {}, run once a role is in.
//
// Run:  node scripts/shots.mjs            (everything)
//       node scripts/shots.mjs diwan kafala
//
// Before running, the projects in D:\Works Exhibition\01-fullstack must be up:
//   MySQL      D:\xampp\mysql\bin\mysqld.exe --defaults-file=D:\xampp\mysql\bin\my.ini --standalone
//   kafala     cd kafala\api            && php artisan serve --port 8000
//   diwan      cd "diwan e-commerce"    && php artisan serve --port 8001
//   takharruj  cd takharruj             && php artisan serve --port 8002
//   booking    cd waeda-booking         && npx vite --port 5173
// Playwright is loaded from booking\node_modules, so no install is needed here.

const PW = 'password';

// Diwan: one sofa in the customer's bag, and the bag open. Only into an empty
// bag, so running the shots again does not pile up sofas. The bag is read by
// its remove buttons: an empty one still links to pieces lately looked at.
async function fillBag(page) {
  const at = (path) => new URL(path, page.url()).href;
  const cart = at('/cart');
  // A product page in a language switches the session to it: ask for the reader's.
  const l = await page.evaluate(() => document.documentElement.lang.slice(0, 2));
  await page.goto(cart, { waitUntil: 'networkidle' });
  const lines = () => page.locator('form[action*="/cart/"] input[name=_method][value=DELETE], form[action*="/cart/remove"]').count();
  if (await lines()) return;
  await page.goto(at(`/${l}/product/modern-sofa`), { waitUntil: 'networkidle' });
  await Promise.all([page.waitForResponse((r) => r.url().endsWith('/cart/add')), page.click('#addToBag')]);
  await page.waitForLoadState('networkidle');
  await page.goto(cart, { waitUntil: 'networkidle' });
  if (!(await lines())) throw new Error('the bag is still empty');
}

export const PROJECTS = {
  /* ------------------------------------------------------------ diwan */
  diwan: {
    base: 'http://127.0.0.1:8001',
    locales: ['ar', 'en'],
    // The shop's pages live at /ar/… and /en/… ({l}); GET /locale/{l} sets the
    // session language that the bag, checkout and panel follow.
    setLocale: async (page, base, l) => { await page.goto(`${base}/locale/${l}`, { waitUntil: 'domcontentloaded' }); },
    // The local demo shop. The customer has a saved room (420 × 360) and a way
    // in (a lift, and a balcony for a hoist), so every verdict is answered.
    roles: {
      customer: { path: '/login', email: 'input[name=email]', password: 'input[name=password]', user: 'customer@fu.local', pass: 'customer1234' },
      admin: { path: '/login', email: 'input[name=email]', password: 'input[name=password]', user: 'admin@fu.local', pass: 'admin1234' },
    },
    groups: {
      shop: { ar: 'المتجر', en: 'Storefront' },
      account: { ar: 'حساب الزبون', en: 'Customer account' },
      admin: { ar: 'لوحة الإدارة', en: 'Admin dashboard' },
    },
    pages: [
      { key: 'home', path: '/{l}', ar: 'الصفحة الرئيسية', en: 'Home', group: 'shop', full: true, mobile: true },
      { key: 'catalogue', path: '/{l}/products', ar: 'المجموعة، بحكمٍ على غرفة الزبون', en: "Catalogue, judged against the customer's room", group: 'shop', as: 'customer', full: true, mobile: true },
      { key: 'category', path: '/{l}/category/living-room', ar: 'تصنيف: غرفة المعيشة', en: 'Category: living room', group: 'shop', full: true },
      { key: 'product', path: '/{l}/product/luxury-sofa', ar: 'صفحة المنتج: هل تتّسع لها الغرفة، وهل تصل إليها', en: 'Product page: does it fit the room, and does it get there', group: 'shop', as: 'customer', full: true, mobile: true },
      // The way in: door, lift or stairs, a villa's inner stairs, a balcony.
      { key: 'way-in', path: '/{l}/product/luxury-sofa', ar: 'طريق القطعة لبيتك', en: 'The way in', group: 'shop', as: 'customer', mobile: true,
        prep: async (page) => {
          await page.evaluate(() => document.getElementById('routeModal')?.showModal());
          await page.waitForTimeout(500);
        } },
      { key: 'lookbook', path: '/{l}/lookbook', ar: 'دفتر الإلهام', en: 'Lookbook', group: 'shop', full: true },
      { key: 'about', path: '/{l}/about', ar: 'من نحن', en: 'About', group: 'shop', full: true },
      { key: 'contact', path: '/{l}/contact', ar: 'تواصل', en: 'Contact', group: 'shop' },
      { key: 'login', path: '/login', ar: 'تسجيل الدخول', en: 'Sign in', group: 'shop', mobile: true },
      // Signed in as a customer: put one piece in the bag so the cart and
      // checkout are photographed with something in them.
      { key: 'cart', path: '/{l}/product/modern-sofa', ar: 'السلة', en: 'Cart', group: 'account', as: 'customer', mobile: true,
        prep: (page) => fillBag(page) },
      // The city sets the delivery fee; the day is booked from the shop's own delivery days.
      { key: 'checkout', path: '/checkout', ar: 'إتمام الطلب: المدينة ورسومها وموعد التوصيل', en: 'Checkout: city, fee and delivery day', group: 'account', as: 'customer', full: true, mobile: true,
        prep: async (page) => {
          await fillBag(page);
          await page.goto(new URL('/checkout', page.url()).href, { waitUntil: 'networkidle' });
          const zone = page.locator('select[name=delivery_zone_id]');
          if (await zone.count()) await zone.selectOption({ index: 1 }).catch(() => {});
          await page.waitForTimeout(400);
        } },
      { key: 'orders', path: '/orders', ar: 'طلباتي', en: 'My orders', group: 'account', as: 'customer' },
      { key: 'order', path: '/orders/4', ar: 'طلب مُسلَّم، ومنه يُطلب الإرجاع', en: 'A delivered order, where a return is asked for', group: 'account', as: 'customer', full: true },
      { key: 'invoice', path: '/orders/4/invoice', ar: 'فاتورة ضريبية مبسّطة برمز ZATCA', en: 'Simplified tax invoice with its ZATCA QR', group: 'account', as: 'customer', full: true, mobile: true },
      { key: 'rooms', path: '/wishlist', ar: 'غرفي والمفضّلة', en: 'Rooms & wishlist', group: 'account', as: 'customer', full: true },
      { key: 'adm-dash', path: '/admin/dashboard', ar: 'نظرة عامة', en: 'Overview', group: 'admin', as: 'admin', full: true, mobile: true },
      { key: 'adm-products', path: '/admin/products', ar: 'المنتجات', en: 'Products', group: 'admin', as: 'admin', mobile: true },
      { key: 'adm-create', path: '/admin/products/create', ar: 'إضافة منتج: الأبعاد وطريقة الوصول', en: 'New product: dimensions and how it arrives', group: 'admin', as: 'admin', full: true },
      { key: 'adm-orders', path: '/admin/orders', ar: 'الطلبات', en: 'Orders', group: 'admin', as: 'admin' },
      { key: 'adm-order', path: '/admin/orders/4', ar: 'طلب: سجلّه وطريق القطعة لبيت الزبون', en: "An order: its history and the customer's way in", group: 'admin', as: 'admin', full: true },
      { key: 'adm-slip', path: '/admin/orders/4/slip', ar: 'ورقة التغليف', en: 'Packing slip', group: 'admin', as: 'admin', full: true },
      { key: 'adm-returns', path: '/admin/returns', ar: 'الإرجاع وأسبابه', en: 'Returns and their reasons', group: 'admin', as: 'admin' },
      { key: 'adm-zones', path: '/admin/delivery-zones', ar: 'مدن التوصيل ورسومها', en: 'Delivery cities and fees', group: 'admin', as: 'admin' },
      { key: 'adm-settings', path: '/admin/settings', ar: 'إعدادات المتجر', en: 'Shop settings', group: 'admin', as: 'admin', full: true },
      { key: 'adm-activity', path: '/admin/activity', ar: 'سجل النشاط', en: 'Activity log', group: 'admin', as: 'admin' },
      { key: 'adm-cats', path: '/admin/categories', ar: 'التصنيفات', en: 'Categories', group: 'admin', as: 'admin' },
      { key: 'adm-users', path: '/admin/users', ar: 'المستخدمون', en: 'Users', group: 'admin', as: 'admin' },
      { key: 'adm-reviews', path: '/admin/reviews', ar: 'الآراء', en: 'Reviews', group: 'admin', as: 'admin' },
    ],
  },

  /* ---------------------------------------------------------- booking */
  // Waeda on its demo backend (localStorage seed, re-dated to today), with the
  // clock pinned to 12:40 in the business's zone: the now-line sits mid-day
  // and the needs-attention queue is full whenever the shots are taken.
  booking: {
    base: 'http://127.0.0.1:5173',
    locales: ['ar', 'en'],
    // ?lang= is remembered by the app, so one visit sets the language for the
    // whole context, the sign-in included.
    setLocale: async (page, base, l) => { await page.goto(`${base}/?lang=${l}`, { waitUntil: 'domcontentloaded' }); },
    timezoneId: 'Asia/Riyadh',
    fixedTime: '12:40',
    // The console's own dark theme, for one shot.
    init: ({ role }) => {
      if (role === 'dark') localStorage.setItem('bookingpro:theme', 'dark');
    },
    roles: {
      operator: { path: '/login', email: 'input[type=email]', password: 'input[type=password]', user: 'admin@waeda.app', pass: 'demo1234', waitFor: '**/app**' },
      dark: { path: '/login', email: 'input[type=email]', password: 'input[type=password]', user: 'admin@waeda.app', pass: 'demo1234', waitFor: '**/app**' },
    },
    groups: {
      public: { ar: 'جهة العميل', en: 'Customer side' },
      app: { ar: 'لوحة التحكم', en: 'Operator console' },
    },
    pages: [
      { key: 'home', path: '/', ar: 'الصفحة الرئيسية: القطاعات والحاسبة والباقات', en: 'Home: sectors, calculator and plans', group: 'public', full: true, mobile: true },
      // A service, a day and a time chosen, so the whole booking path shows.
      { key: 'book', path: '/b/alrayhan', ar: 'صفحة حجز المنشأة', en: 'A business booking page', group: 'public', full: true, mobile: true,
        prep: async (page) => {
          await page.getByText(/تنظيف بشرة عميق|Deep facial cleansing/).first().click();
          await page.waitForTimeout(300);
          await page.locator('[role=radio][data-numeric]:not([disabled])').nth(1).click();
          await page.waitForTimeout(400);
        } },
      // The day settles itself: reminders go out, replies come back, a
      // cancelled slot is refilled from the waitlist.
      { key: 'login', path: '/login', ar: 'الدخول: يومك يترتّب أمامك', en: 'Sign in: the day settles itself', group: 'public', animations: 'allow',
        prep: async (page) => { await page.waitForTimeout(7000); } },
      // The preview builds the page and takes its first booking.
      { key: 'register', path: '/register', ar: 'التسجيل: الصفحة تُبنى أمامك', en: 'Sign up: the page builds itself', group: 'public', animations: 'allow', mobile: true,
        prep: async (page) => {
          if (page.viewportSize().width > 500) return page.waitForTimeout(9700);
          // A phone has no preview beside the form, so it shows the step
          // where the sector is picked. No account is made before step 3.
          await page.locator('form input').nth(0).fill('Ahmed');
          await page.locator('form input[type=email]').fill('owner@example.com');
          await page.locator('form input[type=password]').fill('sample-only-1');
          await page.locator('form button[type=submit]').click();
          await page.waitForTimeout(900);
        } },

      { key: 'board', path: '/app', ar: 'لوحة اليوم', en: 'Day board', group: 'app', as: 'operator', mobile: true },
      { key: 'guard', path: '/app/guard', ar: 'مساعد الحضور', en: 'The appointment guard', group: 'app', as: 'operator', full: true },
      { key: 'calendar', path: '/app/calendar?view=week', ar: 'التقويم', en: 'Calendar', group: 'app', as: 'operator' },
      { key: 'bookings', path: '/app/bookings', ar: 'الحجوزات', en: 'Bookings', group: 'app', as: 'operator', mobile: true },
      { key: 'customers', path: '/app/customers', ar: 'العملاء', en: 'Customers', group: 'app', as: 'operator' },
      // Chart.js times its draw-in against the clock, and the clock here is
      // pinned, so the lines would stay at zero. With reduced motion the app
      // draws them at once.
      { key: 'analytics', path: '/app/analytics?range=30', ar: 'التحليلات', en: 'Analytics', group: 'app', as: 'operator', full: true,
        prep: async (page) => {
          await page.emulateMedia({ reducedMotion: 'reduce' });
          await page.reload({ waitUntil: 'networkidle' });
          await page.waitForTimeout(600);
        } },
      // The booking link is shown with the live address, not the dev server's.
      { key: 'settings', path: '/app/settings', ar: 'الإعدادات', en: 'Settings', group: 'app', as: 'operator', full: true,
        prep: async (page) => {
          await page.evaluate(() => {
            const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            for (let n = w.nextNode(); n; n = w.nextNode()) {
              if (n.nodeValue.includes('127.0.0.1:5173')) n.nodeValue = n.nodeValue.replace('127.0.0.1:5173', 'waeda-booking.vercel.app');
            }
          });
        } },
      { key: 'board-dark', path: '/app', ar: 'لوحة اليوم بالوضع الليلي', en: 'Day board, dark theme', group: 'app', as: 'dark' },
    ],
  },

  /* ------------------------------------------------------- takharruj */
  // The Laravel app serves the public site too (the "project journey" home);
  // the old Next.js frontend is no longer what visitors see.
  grad: {
    base: process.env.GRAD_BASE || 'http://127.0.0.1:8002',
    locales: ['ar', 'en'],
    // GET /locale/{l} sets the locale cookie for the site and the dashboards.
    setLocale: async (page, base, l) => { await page.goto(`${base}/locale/${l}`, { waitUntil: 'domcontentloaded' }); },
    // The welcome tour, the graduation dialog and the walking team are
    // one-time moments kept in localStorage. Mark them seen, so ordinary
    // pages are photographed at rest — except for the two roles that exist
    // to photograph those moments.
    init: ({ role }) => {
      const get = Storage.prototype.getItem;
      Storage.prototype.getItem = function (k) {
        if (typeof k === 'string') {
          if (k.startsWith('journey:')) return '99';
          if (k.startsWith('tour:') && role !== 'fresh') return '1';
          if (k.startsWith('celebrate:') && role !== 'graduate') return '1';
        }
        return get.call(this, k);
      };
      // Signing in already lands on the dashboard and plays the graduation
      // dialog once; the graduate never records it, so the shot sees it too.
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        if (role === 'graduate' && typeof k === 'string' && k.startsWith('celebrate:')) return;
        return set.call(this, k, v);
      };
    },
    roles: {
      admin: { path: '/login', email: '#identify', password: '#password', user: 'admin@admin.com', pass: 'adminadmin' },
      // A supervisor with a completed group, a scheduled defense and an active discussion.
      supervisor: { path: '/login', email: '#identify', password: '#password', user: 'heba.alshawa.205@supervisor.com', pass: 'adminadmin' },
      // A supervisor with a stage plan under way and requests waiting.
      planner: { path: '/login', email: '#identify', password: '#password', user: 'sara.baraka.251@supervisor.com', pass: 'adminadmin' },
      // A student mid-project: the rail has the team, the supervisor and the committee on it.
      student: { path: '/login', email: '#identify', password: '#password', user: 'reham.alkhateeb.238@student.com', pass: 'adminadmin' },
      // The same student on a first visit, for the welcome tour.
      fresh: { path: '/login', email: '#identify', password: '#password', user: 'reham.alkhateeb.238@student.com', pass: 'adminadmin' },
      // A graded student, for the graduation dialog.
      graduate: { path: '/login', email: '#identify', password: '#password', user: 'amer.alsaqqa.324@student.com', pass: 'adminadmin' },
    },
    groups: {
      site: { ar: 'الموقع التعريفي', en: 'Marketing site' },
      student: { ar: 'لوحة الطالب', en: 'Student dashboard' },
      supervisor: { ar: 'لوحة المشرف', en: 'Supervisor dashboard' },
      admin: { ar: 'لوحة الإدارة', en: 'Admin dashboard' },
      moments: { ar: 'لحظات التجربة', en: 'Moments' },
    },
    pages: [
      { key: 'home', path: '/', ar: 'الصفحة الرئيسية ورحلة المشروع', en: 'Home and the project journey', group: 'site', full: true, mobile: true },
      // The team walks the path to the supervisor first; photograph it arrived.
      { key: 'login', path: '/login', ar: 'تسجيل الدخول', en: 'Sign in', group: 'site', mobile: true,
        prep: async (page) => { await page.waitForTimeout(4600); } },

      { key: 'stu-dash', path: '/student/dashboard', ar: 'مشروعي ومساره', en: 'My project and its path', group: 'student', as: 'student', full: true, mobile: true },
      { key: 'stu-discussion', path: '/student/discussion?tab=team', ar: 'نقاش الفريق', en: 'Team discussion', group: 'student', as: 'student', mobile: true },
      { key: 'stu-team', path: '/student/team', ar: 'الفريق والأدوار', en: 'Team and roles', group: 'student', as: 'student' },
      { key: 'stu-explore', path: '/student/projects/explore', ar: 'مشاريع منجزة', en: 'Past projects', group: 'student', as: 'student' },

      { key: 'sup-dash', path: '/supervisor/dashboard', ar: 'مجموعاتي', en: 'My groups', group: 'supervisor', as: 'supervisor', full: true, mobile: true },
      { key: 'sup-project', path: '/supervisor/projects/10', ar: 'إدارة مشروع', en: 'Project management', group: 'supervisor', as: 'supervisor', full: true },
      { key: 'sup-plan', path: '/supervisor/plan', ar: 'خطة المراحل', en: 'Stage plan', group: 'supervisor', as: 'planner', full: true, mobile: true },
      { key: 'sup-discussion', path: '/supervisor/discussion/10', ar: 'النقاش الحيّ', en: 'Live discussion', group: 'supervisor', as: 'supervisor' },
      { key: 'sup-defenses', path: '/supervisor/defenses', ar: 'مناقشاتي', en: 'My defenses', group: 'supervisor', as: 'supervisor' },
      { key: 'sup-requests', path: '/supervisor/dashboard/projects/request', ar: 'طلبات الإشراف', en: 'Supervision requests', group: 'supervisor', as: 'planner', mobile: true },
      { key: 'sup-archive', path: '/supervisor/projects/archive', ar: 'الأرشيف', en: 'Archive', group: 'supervisor', as: 'supervisor' },

      { key: 'dash', path: '/admin/dashboard', ar: 'نظرة عامة', en: 'Overview', group: 'admin', as: 'admin', full: true, mobile: true },
      { key: 'defenses', path: '/admin/defenses?week=2026-10-11', ar: 'مخطِّط المناقشات واللجان', en: 'Defense planner and committees', group: 'admin', as: 'admin', full: true },
      { key: 'students', path: '/admin/students', ar: 'الطلبة', en: 'Students', group: 'admin', as: 'admin', mobile: true },
      { key: 'groups', path: '/admin/groups/index', ar: 'المجموعات', en: 'Groups', group: 'admin', as: 'admin' },
      { key: 'group', path: '/admin/groups/33/show', ar: 'تفاصيل مجموعة', en: 'Group detail', group: 'admin', as: 'admin', full: true },
      { key: 'audit', path: '/admin/audit', ar: 'سجلّ التدقيق', en: 'Audit log', group: 'admin', as: 'admin' },
      { key: 'semesters', path: '/admin/semesters', ar: 'الفصول الدراسية', en: 'Semesters', group: 'admin', as: 'admin' },
      { key: 'specialize', path: '/admin/specialize', ar: 'التخصصات', en: 'Specialisations', group: 'admin', as: 'admin' },

      // One-time moments, caught mid-flight.
      { key: 'stu-grade', path: '/student/dashboard', ar: 'لحظة التخرّج', en: 'The graduation moment', group: 'moments', as: 'graduate', animations: 'allow', mobile: true,
        prep: async (page) => { await page.waitForSelector('dialog.celebrate[open]', { timeout: 8000 }); await page.waitForTimeout(400); } },
      { key: 'stu-tour', path: '/student/dashboard', ar: 'الجولة التعريفية', en: 'The welcome tour', group: 'moments', as: 'fresh',
        prep: async (page) => {
          await page.waitForSelector('.tour:not([hidden]) .tour-next', { timeout: 8000 });
          await page.waitForTimeout(500);
          await page.click('.tour-next');
          await page.waitForTimeout(700);
        } },
      { key: 'confirm', path: '/supervisor/discussion/10', ar: 'نافذة التأكيد', en: 'Confirmation dialog', group: 'moments', as: 'supervisor',
        prep: async (page) => {
          await page.evaluate(() => { const f = document.querySelector('.msg-del'); if (f) f.requestSubmit(f.querySelector('button')); });
          await page.waitForSelector('dialog.app-dialog[open]', { timeout: 8000 });
          await page.waitForTimeout(500);
        } },
    ],
  },

  /* ----------------------------------------------------------- kafala */
  lamma: {
    base: process.env.LAMMA_BASE || 'https://lamma-sponsorship.vercel.app',
    locales: ['ar', 'en'],
    // The site's English pages live under /en; the admin keeps one address and
    // reads its language from the browser.
    pathOf: (path, l) => (l === 'ar' || path.startsWith('/admin') ? path : `/${l}${path === '/' ? '' : path}`),
    setLocale: async (page, base, l) => {
      await page.addInitScript((k) => { try { localStorage.setItem('lamma.admin.locale', k); } catch {} }, l);
    },
    roles: {
      // The public site logs in through the API and redirects to the portal.
      sponsor: { path: '/login', email: '#email', password: '#password', user: 'sponsor@lamma.org', pass: PW, waitFor: '**/dashboard**' },
      admin: { path: '/admin/login', email: '#email', password: '#password', user: 'admin@lamma.org', pass: PW, waitFor: '**/admin/dashboard**' },
    },
    groups: {
      public: { ar: 'الموقع العام', en: 'Public site' },
      portal: { ar: 'بوابة الكافل', en: 'Sponsor portal' },
      admin: { ar: 'لوحة الإدارة', en: 'Admin dashboard' },
    },
    pages: [
      // The cover: the site as a visitor first meets it, captured in high definition.
      { key: 'home', path: '/', ar: 'الصفحة الرئيسية', en: 'Home', group: 'public', full: true, mobile: true, hd: true },
      { key: 'orphans', path: '/orphans', ar: 'الأيتام', en: 'Orphans', group: 'public', full: true, mobile: true },
      { key: 'orphan', path: '/orphan?id=KFL-1045', ar: 'ملف يتيم', en: 'Orphan profile', group: 'public', full: true, mobile: true },
      { key: 'programs', path: '/programs', ar: 'البرامج', en: 'Programs', group: 'public', full: true },
      { key: 'transparency', path: '/transparency', ar: 'الشفافية', en: 'Transparency', group: 'public', full: true, mobile: true },
      { key: 'about', path: '/about', ar: 'عن لمّة', en: 'About', group: 'public', full: true },
      { key: 'blog', path: '/blog', ar: 'المدوّنة', en: 'Blog', group: 'public', full: true },
      { key: 'post', path: '/post?slug=%D9%83%D9%8A%D9%81-%D9%86%D8%AA%D8%AD%D9%82%D9%82-%D9%85%D9%86-%D9%83%D9%84-%D8%AD%D8%A7%D9%84%D8%A9', ar: 'مقال', en: 'Article', group: 'public', full: true },
      { key: 'faq', path: '/faq', ar: 'الأسئلة الشائعة', en: 'FAQ', group: 'public' },
      { key: 'contact', path: '/contact', ar: 'تواصل', en: 'Contact', group: 'public' },
      { key: 'checkout', path: '/checkout?id=KFL-1045', ar: 'بدء كفالة', en: 'Start a sponsorship', group: 'public', full: true, mobile: true },
      { key: 'login', path: '/login', ar: 'تسجيل الدخول', en: 'Sign in', group: 'public' },
      { key: 'register', path: '/register', ar: 'إنشاء حساب', en: 'Register', group: 'public' },
      { key: 'notfound', path: '/this-page-does-not-exist', ar: 'صفحة 404', en: '404 page', group: 'public' },
      { key: 'portal', path: '/dashboard', ar: 'بوابة الكافل', en: 'Sponsor portal', group: 'portal', as: 'sponsor', full: true, mobile: true },
      { key: 'adm-login', path: '/admin/login', ar: 'دخول الإدارة', en: 'Admin sign in', group: 'admin' },
      { key: 'adm-dash', path: '/admin/dashboard', ar: 'نظرة عامة', en: 'Overview', group: 'admin', as: 'admin', full: true, mobile: true,
        // The chart draws itself over half a second and again when the page is
        // measured for a full shot; with reduced motion it is simply there.
        // SHOTS_DATE: early in a month its totals are still zero.
        prep: async (page) => { await page.emulateMedia({ reducedMotion: 'reduce' }); if (process.env.SHOTS_DATE) await page.clock.setFixedTime(new Date(process.env.SHOTS_DATE)); await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(1200); } },
      { key: 'adm-orphans', path: '/admin/orphans', ar: 'الأيتام', en: 'Orphans', group: 'admin', as: 'admin', mobile: true },
      { key: 'adm-orphan', path: '/admin/orphans/1', ar: 'ملف يتيم', en: 'Orphan file', group: 'admin', as: 'admin', full: true },
      { key: 'adm-families', path: '/admin/families', ar: 'الأسر', en: 'Families', group: 'admin', as: 'admin' },
      { key: 'adm-sponsors', path: '/admin/sponsors', ar: 'الكفلاء', en: 'Sponsors', group: 'admin', as: 'admin' },
      { key: 'adm-sponsorships', path: '/admin/sponsorships', ar: 'الكفالات', en: 'Sponsorships', group: 'admin', as: 'admin' },
      { key: 'adm-payments', path: '/admin/payments', ar: 'المدفوعات', en: 'Payments', group: 'admin', as: 'admin' },
      { key: 'adm-disburse', path: '/admin/disbursements', ar: 'الصرف', en: 'Disbursements', group: 'admin', as: 'admin' },
      { key: 'adm-reports', path: '/admin/reports', ar: 'التقارير', en: 'Reports', group: 'admin', as: 'admin' },
      { key: 'adm-visits', path: '/admin/visits', ar: 'الزيارات الميدانية', en: 'Field visits', group: 'admin', as: 'admin' },
      { key: 'adm-messages', path: '/admin/messages', ar: 'الرسائل', en: 'Messages', group: 'admin', as: 'admin' },
      { key: 'adm-contacts', path: '/admin/contacts', ar: 'رسائل التواصل', en: 'Contact messages', group: 'admin', as: 'admin' },
      { key: 'adm-users', path: '/admin/users', ar: 'المستخدمون', en: 'Users', group: 'admin', as: 'admin' },
      { key: 'adm-content', path: '/admin/content', ar: 'محتوى الموقع', en: 'Site content', group: 'admin', as: 'admin' },
      { key: 'adm-settings', path: '/admin/settings', ar: 'الإعدادات', en: 'Settings', group: 'admin', as: 'admin' },
      { key: 'adm-activity', path: '/admin/activity', ar: 'سجل النشاط', en: 'Activity log', group: 'admin', as: 'admin' },
    ],
  },

  /* ----------------------------------------------------------- baydar */
  // Baydar, formerly Opsight: the cookie and storage names kept the old
  // prefix, and so do the demo accounts. The public demo. Signed out, the language is a cookie; signed in, it is
  // the account's own preference, so each role is switched to the locale
  // being shot. Arabic is shot first, so the English pass leaves the shared
  // demo accounts in English, as the nightly reset would.
  baydar: {
    base: 'https://baydar-demo.vercel.app',
    locales: ['ar', 'en'],
    setLocale: async (page, base, l) => {
      await page.context().addCookies([{ name: 'opsight_locale', value: l, url: base }]);
    },
    afterLogin: async (page, base, l) => {
      const status = await page.evaluate(async (l) => {
        const t = decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] || '');
        const r = await fetch('/api/v1/me/preferences', {
          method: 'PATCH', credentials: 'include',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-XSRF-TOKEN': t },
          body: JSON.stringify({ locale: l, numerals: 'latn' }),
        });
        return r.status;
      }, l);
      if (status >= 400) throw new Error(`language not saved (${status})`);
    },
    // The demo accounts' addresses are never verified, so every signed-in
    // screen carries a "confirm your email" banner that is about the demo, not
    // the product. It names the account's address, which is how it is found.
    beforeShot: () => {
      document.querySelectorAll('[role="status"]').forEach((el) => {
        if (/@[a-z]+\.test/.test(el.textContent || '')) el.remove();
      });
    },
    // The focus-mode hint and the install invitation are one-time; mark them seen.
    init: () => {
      localStorage.setItem('opsight:seen:focus-mode', 'dismissed');
      localStorage.setItem('opsight:seen:install', 'dismissed');
    },
    roles: {
      owner: { path: '/login', email: '#email', password: '#password', user: 'owner@opsight.test', pass: PW, waitFor: '**/dashboard**', reveal: /email|بريد/i },
      staff: { path: '/login', email: '#email', password: '#password', user: 'staff@opsight.test', pass: PW, waitFor: '**/dashboard**', reveal: /email|بريد/i },
      // The second business on the same installation, in Kuwaiti dinars.
      alnoor: { path: '/login', email: '#email', password: '#password', user: 'owner@alnoor.test', pass: PW, waitFor: '**/dashboard**', reveal: /email|بريد/i },
    },
    groups: {
      insight: { ar: 'الأرقام والتحليل', en: 'Figures and analysis' },
      ops: { ar: 'العمليات اليومية', en: 'Daily operations' },
      admin: { ar: 'الإدارة والصلاحيات', en: 'Administration and access' },
    },
    pages: [
      // The public front page: the hero only, as the threshing below it is
      // pinned to the scroll and a full-page capture would cut it apart.
      { key: 'landing', path: '/', ar: 'الصفحة العامة: متجرك يخبرك كم بعت، وبيدر يخبرك هل ربحت', en: 'The public page: your store tells you what you sold, Baydar whether you made money', group: 'insight', mobile: true,
        prep: async (page) => { await page.waitForTimeout(2500); } },
      { key: 'pricing', path: '/pricing', ar: 'الأسعار: أربع باقات في جدول واحد', en: 'Pricing: four plans in one table', group: 'admin', full: true },
      { key: 'login', path: '/login', ar: 'الدخول بحساب تجريبي لكل دور', en: 'Sign in with a demo account per role', group: 'insight', mobile: true },
      // The cover: the owner's dashboard, captured in high definition.
      { key: 'dashboard', path: '/dashboard', ar: 'لوحة المالك: صافي الربح بعد كل المصاريف أولاً', en: "The owner's dashboard: net profit after every expense, first", group: 'insight', as: 'owner', full: true, mobile: true, hd: true },
      { key: 'cash', path: '/forecasts', ar: 'النقد ثلاثة عشر أسبوعاً، وحد الأمان', en: 'Cash thirteen weeks out, against the safety line', group: 'insight', as: 'owner', full: true,
        prep: async (page) => {
          await page.getByRole('tab', { name: /النقد|Cash/ }).first().click();
          await page.waitForLoadState('networkidle');
          await page.waitForTimeout(1500);
        } },
      { key: 'stock', path: '/forecasts', ar: 'متى ينفد كل منتج، ومتى يُطلب', en: 'When each product runs out, and when to reorder', group: 'insight', as: 'owner', full: true },
      { key: 'analytics', path: '/analytics', ar: 'التحليلات والمقارنات', en: 'Analytics and comparisons', group: 'insight', as: 'owner', full: true, mobile: true },
      { key: 'staff-dash', path: '/dashboard', ar: 'لوحة الموظف: بلا تكلفة ولا ربح', en: "The staff dashboard: no cost, no profit", group: 'admin', as: 'staff', full: true },
      // Its orders rather than its dashboard: a dozen orders, all this month, make
      // every comparison a jump of hundreds of percent. The list shows the point,
      // dinars and numbering of its own, without the noise.
      { key: 'alnoor', path: '/orders', ar: 'شركة ثانية بالدينار الكويتي، بطلباتها وترقيمها، معزولة عن الأولى', en: 'A second company in Kuwaiti dinars, with its own orders and numbering, isolated from the first', group: 'admin', as: 'alnoor' },
      { key: 'orders', path: '/orders', ar: 'الطلبات', en: 'Orders', group: 'ops', as: 'owner', mobile: true },
      // The newest order: its lines, payments and history.
      { key: 'order', path: '/orders', ar: 'طلب: بنوده وتكاليف بيعه وربحه', en: 'An order: its lines, its selling costs and its profit', group: 'ops', as: 'owner', full: true, mobile: true,
        // Opened by its id from the API: the desktop table opens a row on a
        // click handler, so there is no link to follow.
        prep: async (page) => {
          const id = await page.evaluate(async () => (await (await fetch('/api/v1/orders?per_page=1', { headers: { Accept: 'application/json' }, credentials: 'include' })).json()).data[0].id);
          await page.goto(`${new URL(page.url()).origin}/orders/${id}`, { waitUntil: 'networkidle' });
        } },
      { key: 'new-order', path: '/orders/new', ar: 'طلب جديد', en: 'A new order', group: 'ops', as: 'staff', full: true },
      { key: 'customers', path: '/customers', ar: 'الزبائن', en: 'Customers', group: 'ops', as: 'owner' },
      { key: 'customer', path: '/customers', ar: 'ملف زبون', en: 'A customer', group: 'ops', as: 'owner', full: true,
        prep: async (page) => {
          const id = await page.evaluate(async () => (await (await fetch('/api/v1/customers?per_page=1', { headers: { Accept: 'application/json' }, credentials: 'include' })).json()).data[0].id);
          await page.goto(`${new URL(page.url()).origin}/customers/${id}`, { waitUntil: 'networkidle' });
        } },
      { key: 'products', path: '/products', ar: 'المنتجات بتكلفتها', en: 'Products with their cost', group: 'ops', as: 'owner' },
      { key: 'inventory', path: '/inventory', ar: 'المخزون', en: 'Inventory', group: 'ops', as: 'owner', mobile: true },
      { key: 'expenses', path: '/expenses', ar: 'المصاريف، ومنها ما يتكرّر كل شهر', en: 'Expenses, the monthly ones included', group: 'ops', as: 'owner' },
      // Ctrl+K: one search across what the role may see.
      { key: 'search', path: '/dashboard', ar: 'البحث الشامل', en: 'Global search', group: 'ops', as: 'owner',
        prep: async (page) => {
          await page.keyboard.press('Control+k');
          await page.waitForTimeout(400);
          await page.keyboard.type('desk');
          await page.waitForTimeout(1500);
        } },
      { key: 'activity', path: '/activity', ar: 'سجل النشاط', en: 'Activity log', group: 'admin', as: 'owner' },
      { key: 'users', path: '/settings/users', ar: 'المستخدمون وأدوارهم', en: 'Users and their roles', group: 'admin', as: 'owner' },
      { key: 'integrations', path: '/settings/integrations', ar: 'المتاجر المرتبطة', en: 'Connected stores', group: 'admin', as: 'owner', full: true },
      { key: 'settings', path: '/settings', ar: 'إعدادات الشركة: تكاليف البيع والباقة', en: 'Company settings: selling costs and the plan', group: 'admin', as: 'owner', full: true },
    ],
  },
};
