// Site-level content that is not a project: services, skills, timeline.
// Same rule as projects.js — nothing here that is not true of the real work.

// What a client can hire me for. Each one is named the way a client would
// name it, not the way a stack would, and each cites the project that already
// does it — a service with a case study behind it is a claim you can check.
// `proof` is a project slug, or null where nothing here demonstrates it yet.
export const SERVICES = [
  {
    icon: 'store', proof: 'diwan', visual: 'shop',
    ar: { h: 'متاجر إلكترونية', b: 'متجر عربي كامل فيه الكتالوج والمخزون والسلّة والطلبات والفواتير. قاعدة البيانات هي التي تضبط المخزون، فآخر قطعة تُباع مرّة واحدة فقط.' },
    en: { h: 'E-commerce', b: 'A full Arabic store with a catalogue, stock, cart, orders and invoices. The database keeps track of stock, so the last piece can only be sold once.' },
    tier: 'core',
    for: { ar: 'متجر يبيع أونلاين، وخاصة بالعربية.', en: 'A shop that sells online, especially in Arabic.' },
    get: { ar: 'واجهة متجر وسلّة ودفع، ومخزون وطلبات وفواتير، ولوحة تحكم.', en: 'A storefront, cart and checkout, stock, orders and invoices, and an admin panel.' },
  },
  {
    icon: 'calendar', proof: 'booking', visual: 'book',
    ar: { h: 'أنظمة حجوزات ومواعيد', b: 'يحجز العميل من جواله دون أن يفتح حساباً. الأوقات تُحسب من ساعات دوامك الفعلية، ولا يمكن أن يحجز شخصان الموعد نفسه.' },
    en: { h: 'Booking systems', b: 'Customers book from their phone without making an account. Times come from your actual working hours, and two people can’t book the same slot.' },
    tier: 'core',
    for: { ar: 'عيادات وصالونات ومراكز تدريب، وكل عمل يقوم على المواعيد.', en: 'Clinics, salons, training centres: any business that runs on appointments.' },
    get: { ar: 'صفحة حجز لعملائك، ولوحة يدير منها فريقك يومه. والأوقات تُحسب من دوامك الحقيقي.', en: 'A booking page for your customers and a console your team runs the day from. Times are worked out from your real hours.' },
  },
  {
    icon: 'layout', proof: 'baydar', visual: 'dash',
    ar: { h: 'أنظمة أعمال ولوحات تحكم', b: 'أدوار وصلاحيات وسير عمل. والجداول تبقى سريعة حتى مع آلاف السجلات.' },
    en: { h: 'Business systems and dashboards', b: 'Roles, permissions and workflows. Tables stay fast even with thousands of rows.' },
    tier: 'core',
    for: { ar: 'منشأة يعمل فيها أكثر من دور على البيانات نفسها.', en: 'A business where several roles work on the same data.' },
    get: { ar: 'أدوار وصلاحيات يفحصها الخادم، وسير عمل، وجداول تبقى سريعة مع آلاف السجلات.', en: 'Roles and permissions checked on the server, workflows, and tables that stay fast at thousands of rows.' },
  },
  {
    icon: 'database', proof: 'lamma', visual: 'api',
    ar: { h: 'قواعد بيانات وواجهات برمجية', phrase: 'قواعد بيانات وواجهات برمجية', b: 'مخطّط لا يقبل البيانات الخاطئة من الأصل، وAPI موثّق تغطّيه اختبارات.' },
    en: { h: 'Database design and APIs', phrase: 'database design and APIs', b: 'A schema that won’t accept bad data in the first place, and a documented API with tests behind it.' },
  },
  {
    // Figma to code. No project here claims a Figma source, so this one cites
    // no project: it names the stack it is delivered in instead, and its
    // picture is drawn, not a screenshot passed off as the result.
    icon: 'layout', proof: null, visual: 'figma', note: 'Vue 3 · Next.js · Tailwind CSS',
    ar: { h: 'تحويل تصاميم Figma إلى كود', b: 'أحوّل تصميمك إلى واجهة تعمل، متجاوبة وبالعربية والإنجليزية. وأحافظ على المسافات والخطوط التي اخترتها.' },
    en: { h: 'Figma to code', b: 'I turn your design into a working front end, responsive and in Arabic and English. The spacing and type stay as you chose them.' },
  },
  {
    // Testing is demonstrated in the work itself: Pest and PHPUnit suites in
    // all five projects, Playwright in three, and the booking system's
    // concurrency test opens two real sessions. A skill, not a job title.
    icon: 'shield', proof: 'booking', visual: 'tests',
    ar: { h: 'اختبارات وضمان جودة', phrase: 'اختبارات وضمان جودة', b: 'اختبارات آلية لتطبيق لارافيل قائم، حتى يبقى الخطأ الذي أصلحناه مُصلَحاً بعد التعديل التالي.' },
    en: { h: 'Testing & QA', phrase: 'testing & QA', b: 'Automated tests for a Laravel app you already have, so a bug we fixed stays fixed after the next change.' },
  },
  {
    // Shown in Diwan's assistant and description drafts; listed without a
    // proof label by choice.
    icon: 'spark', proof: null, visual: 'ai',
    ar: { h: 'ربط الذكاء الاصطناعي بتطبيقك', phrase: 'ربط الذكاء الاصطناعي بتطبيقك', b: 'أربط نموذجاً مثل Claude ببيانات تطبيقك وقواعده. يجيب المساعد من بياناتك الحقيقية، وتُكتب النصوص من سجلّاتك. لا يستخدم إلا ما هو موجود فعلاً، وتغطّيه اختبارات.' },
    en: { h: 'AI integration', phrase: 'AI integration', b: 'I connect a model like Claude to your app’s own data and rules. The assistant answers from your real data, and text is drafted from your records. It only uses what actually exists, and it’s covered by tests.' },
  },
  {
    icon: 'code', proof: null, visual: 'diff', note: 'Laravel · PHP',
    ar: { h: 'تطوير مشروع قائم', b: 'أكمل تطبيقاً موجوداً أو أصلحه. أقرأ الكود أولاً، ثم أجري أصغر تغيير يحلّ المشكلة.' },
    en: { h: 'Work on an existing project', b: 'I finish or fix an app that already exists. I read the code first, then make the smallest change that solves the problem.' },
    tier: 'core',
    for: { ar: 'تطبيق موجود يحتاج إكمالاً أو إصلاحاً أو ميزة جديدة.', en: 'An application that already exists and needs finishing, fixing or a new feature.' },
    get: { ar: 'تغيير صغير وواضح يحلّ المشكلة، واختبار يمنعها من العودة.', en: 'A small, readable change that fixes the problem, plus a test so it stays fixed.' },
  },
];

// Capabilities grouped the way work divides, not rated out of five. The chips
// are only tools that appear in the stacks above; the counts underneath say in
// how many of the five projects each one is actually used, which is a fact
// about the work rather than an opinion about me.
export const CAPABILITIES = [
  {
    key: 'backend',
    ar: { h: 'الخلفية وقواعد البيانات', b: 'منطق العمل والصلاحيات والمعاملات على الخادم. وقواعد MySQL أصمّمها من الصفر.' },
    en: { h: 'Backend & database', b: 'Business logic, permissions and transactions on the server. I design the MySQL schemas from scratch.' },
    items: ['Laravel', 'PHP', 'MySQL', 'REST API'],
  },
  {
    key: 'frontend',
    ar: { h: 'تطوير الواجهات', b: 'Vue أو React حسب المشروع، مثل لوحة تحكم بـ Vue وتطبيق بـ Next.js.' },
    en: { h: 'Frontend development', b: 'Vue or React, depending on the project. For example, a Vue console and a Next.js app.' },
    items: ['Vue 3', 'React', 'Next.js'],
  },
  {
    key: 'ui',
    ar: { h: 'بناء الواجهة', b: 'واجهات متجاوبة بالعربية والإنجليزية، من اليمين لليسار ومن اليسار لليمين.' },
    en: { h: 'UI development', b: 'Responsive interfaces in Arabic and English, right to left and left to right.' },
    items: ['Tailwind CSS'],
  },
  {
    key: 'testing',
    ar: { h: 'الهندسة والاختبار', b: 'اختبارات PHP للقواعد، وVitest لمنطق الواجهة، وPlaywright في المتصفح.' },
    en: { h: 'Engineering & testing', b: 'PHP tests for the rules, Vitest for the interface logic, Playwright in the browser.' },
    items: ['Pest', 'PHPUnit', 'Vitest', 'Playwright'],
  },
  {
    key: 'ai',
    ar: { h: 'ربط الذكاء الاصطناعي', b: 'أربط نماذج مثل Claude ببيانات التطبيق وقواعده. الإجابات تأتي بشكل محدّد، والأدوات للقراءة فقط.' },
    en: { h: 'AI integration', b: 'I connect models like Claude to the app’s own data and rules. Answers come back in a fixed shape, and the tools can only read.' },
    items: ['Claude API'],
  },
];

// Client quotes. Leave empty and the section is not rendered.
// Each item: { ar: { quote, name, role }, en: { quote, name, role } }
export const TESTIMONIALS = [];

// The hero "test run". Every entry is a real test file in one of the projects
// above, and the sentence is the rule that test protects.
// Each entry is a real test file in one of the projects above. `ar`/`en` is
// the rule the test protects — the hero runner prints those. `prob` and `dec`
// split that rule into the two halves a reader needs in that order: what goes
// wrong for the business, and what was decided about it. Both are lifted from
// the technical points in projects.js, not written fresh.
export const HERO_TESTS = [
  {
    file: 'ConcurrentBookingTest.php', project: 'booking',
    ar: 'إذا أكّد مشغّلان الموعد نفسه في الثانية نفسها، يخسر الثاني',
    en: 'If two operators confirm the same slot in the same second, the second one loses',
    probAr: 'زبونان يطلبان الموعد نفسه في اللحظة نفسها.',
    probEn: 'Two customers ask for the same slot at the same moment.',
    decAr: 'الـAPI يقفل صف المورد قبل أن يفحص التداخل، وذلك داخل المعاملة التي تكتب الحجز.',
    decEn: 'The API locks the resource row before it checks for an overlap. This happens inside the transaction that writes the booking.',
  },
  {
    file: 'StockTest.php', project: 'diwan',
    ar: 'آخر قطعة في المخزون لا تُباع مرّتين',
    en: 'The last piece in stock can’t be sold twice',
    probAr: 'آخر قطعة في المخزون يشتريها زبونان معاً.',
    probEn: 'Two customers buy the last piece in stock at once.',
    decAr: 'الشراء يقفل صف المنتج بـ lockForUpdate داخل المعاملة نفسها التي تكتب الطلب.',
    decEn: 'Checkout locks the product row with lockForUpdate inside the transaction that writes the order.',
  },
  {
    file: 'OrderHistoryTest.php', project: 'diwan',
    ar: 'سطر الطلب يبقى بعد سحب المنتج من الكتالوج',
    en: 'An order line stays after the product is retired',
    probAr: 'سحب قطعة من الكتالوج كان يمحوها من كل طلب سابق.',
    probEn: 'Retiring a piece used to erase it from every past order.',
    decAr: 'تُفرَّغ الأعمدة ولا يمتدّ الحذف إلى السطر. ويحتفظ كل سطر بلقطة من الاسم والصورة.',
    decEn: 'The columns are released and the delete doesn’t cascade to the line. Each line keeps a snapshot of the name and image.',
  },
  {
    file: 'DisbursementRecordTest.php', project: 'lamma',
    ar: 'من سجّل الصرف لا يستطيع اعتماده',
    en: 'Whoever recorded a disbursement can’t approve it',
    probAr: 'شخص واحد يسجّل عملية صرف ويعتمدها بنفسه.',
    probEn: 'One person records a disbursement and signs it off themselves.',
    decAr: 'سياسة في الكود تفحص ذلك، فلا يعتمد الأمر على الواجهة. والسجل المعتمَد لا يُعدَّل، وإنما يُعكَس بقيد مضاد.',
    decEn: 'A policy in the code checks this, so it doesn’t depend on the interface. An approved record is never edited. It’s reversed with a counter-entry.',
  },
  {
    file: 'FieldRedactionTest.php', project: 'baydar',
    ar: 'الموظف لا تصله تكلفة المنتج في القائمة ولا في صفحته',
    en: 'Staff never receive a product’s cost, in the list or on its own page',
    probAr: 'تكلفة مخفية في الشاشة تبقى ظاهرة لمن يفتح أدوات المتصفح.',
    probEn: 'A cost hidden on screen is still there for anyone who opens the browser’s tools.',
    decAr: 'إذا كان الدور لا يحقّ له رؤية حقل، يحذفه الـ API من الاستجابة نفسها. فإخفاؤه في الواجهة وحده لا يكفي.',
    decEn: 'If a role isn’t allowed to see a field, the API leaves it out of the response. Hiding it in the interface isn’t enough.',
  },
  {
    file: 'PassageTest.php', project: 'diwan',
    ar: 'لا نقول إن القطعة تمرّ ما دامت خطوة على طريقها لم تُقَس',
    en: 'A piece is never said to get in while any step on the way is unmeasured',
    probAr: 'كنبة تتّسع للغرفة ثم تعلق في المصعد أو عند منعطف الدرج.',
    probEn: 'A sofa that fits the room sticks in the lift or at the turn of the stairs.',
    decAr: 'نفحص الطريق خطوةً خطوة بهامش ٢ سم من كل جانب، وأسوأ خطوة هي التي تقرّر. وما لم يُقَس يبقى «لم يُفحص».',
    decEn: 'The way in is checked one step at a time, with a 2 cm margin on each side. The worst step decides. An unmeasured step stays marked unchecked.',
  },
  {
    file: 'OrphanGridSortTest.php', project: 'lamma',
    ar: 'شبكة الأيتام تُفرز بالفهرس دون filesort',
    en: 'The orphan grid sorts using the index, with no filesort',
    probAr: 'الصفحة التي تُظهر الأقلّ كفالةً كانت تبطؤ كلّما زاد عدد الأيتام.',
    probEn: 'The page that finds the least-funded children slowed down as more were added.',
    decAr: 'وحّدتُ اتجاهَي الفرز حتى يقرأ المحرّك الفهرس بالعكس. والفهرس على (status, funded_percent, id).',
    decEn: 'I made both sort directions the same, so the engine can read the index backwards. The index is on (status, funded_percent, id).',
  },
];

// Working rules shown on the home page timeline. Every one of them is
// something a project in projects.js actually does — see the note on each.
export const PROCESS = {
  ar: [
    { h: 'العربية من أول سطر', b: 'الاتجاه جزء من التخطيط منذ البداية، ولا أعكسه في آخر المشروع. الأرقام والأيقونات والفلاتر تبقى في مكانها الصحيح.' },
    { h: 'القواعد في طبقة البيانات', b: 'الصلاحيات والمخزون والتزامن أعالجها في قاعدة البيانات، داخل المعاملة نفسها. إخفاء زرّ في الواجهة لا يكفي.' },
    { h: 'اختبار لكل قاعدة تهمّ', b: 'ما لا يفحصه اختبار ينكسر عند أول تعديل يجريه غيري. حتى قواعد نظام التصميم أكتبها كاختبارات.' },
    // Lamma: date_of_birth not age. Booking: availability computed not stored.
    { h: 'أخزّن الحقائق وأحسب الباقي', b: 'أخزّن تاريخ الميلاد وأحسب العمر منه. والأوقات المتاحة تُولَّد من القواعد ولا تُحفظ في جدول. فالرقم المحفوظ في مكانين سيختلف يوماً ما.' },
    // Diwan: order lines survive catalogue. Kafala: approved records reversed, never edited.
    { h: 'السجلّ لا يُمحى', b: 'سطر الطلب يبقى بعد حذف المنتج. والقيد المعتمَد لا يُعدَّل، وإنما يُعكَس بقيد مضاد. ويمكن دائماً الرجوع إلى ما حدث فعلاً.' },
    // Takharruj: server-side tables. Kafala: idempotency key on payments.
    { h: 'يعمل عند ٥٠٠ سجل كما عند ٥٠٠٠', b: 'الترقيم والفرز والبحث تتمّ في قاعدة البيانات وليس في المتصفح. والطلب المكرّر يرفضه المحرّك نفسه، فلا يعتمد الأمر على حرص من يكتب الكود.' },
  ],
  en: [
    { h: 'Arabic from the first line', b: 'Direction is part of the layout from the start. I don’t flip it at the end. Numbers, icons and filters stay where they should.' },
    { h: 'Rules go in the data layer', b: 'I handle permissions, stock and concurrency in the database, inside the same transaction. Hiding a button in the interface isn’t enough.' },
    { h: 'A test for every rule that matters', b: 'If no test checks something, it breaks the first time someone else edits the code. I write even the design-system rules as tests.' },
    { h: 'Store facts, calculate the rest', b: 'I store the date of birth and work out the age from it. Free slots are generated from the rules and aren’t kept in a table. A number saved in two places will disagree one day.' },
    { h: 'History is never deleted', b: 'An order line stays after the product is deleted. An approved entry is never edited. It’s reversed with a counter-entry. You can always go back to what actually happened.' },
    { h: 'Works at 500 rows like at 5,000', b: 'Pagination, sorting and search run in the database, not the browser. A duplicate request is refused by the engine itself, so it doesn’t depend on the code being careful.' },
  ],
};

// Experience / education timeline. Leave empty and the section is not rendered.
// Each item: { period: '2024 — 2026', ar: { h, org, b }, en: { h, org, b } }
export const TIMELINE = [];
