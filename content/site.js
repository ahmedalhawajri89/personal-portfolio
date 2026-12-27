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
    ar: { h: 'ربط الذكاء الاصطناعي بتطبيقك', phrase: 'ربط الذكاء الاصطناعي بتطبيقك', b: 'أربط النموذج الذي تختاره، مثل Claude أو ChatGPT أو Gemini، ببيانات تطبيقك وقواعده. يجيب المساعد من بياناتك الحقيقية، وتُكتب النصوص من سجلّاتك. لا يستخدم إلا ما هو موجود فعلاً، وتغطّيه اختبارات.' },
    en: { h: 'AI integration', phrase: 'AI integration', b: 'I connect the model you choose, such as Claude, ChatGPT or Gemini, to your app’s own data and rules. The assistant answers from your real data, and text is drafted from your records. It only uses what actually exists, and it’s covered by tests.' },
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
    items: ['Tailwind CSS', 'Bootstrap'],
  },
  {
    key: 'testing',
    ar: { h: 'الهندسة والاختبار', b: 'اختبارات PHP للقواعد، وVitest لمنطق الواجهة، وPlaywright في المتصفح.' },
    en: { h: 'Engineering & testing', b: 'PHP tests for the rules, Vitest for the interface logic, Playwright in the browser.' },
    items: ['Pest', 'PHPUnit', 'Vitest', 'Playwright'],
  },
  {
    key: 'ai',
    ar: { h: 'ربط الذكاء الاصطناعي', b: 'أربط تطبيقك بالنموذج الذي تختاره: Claude أو ChatGPT أو Gemini أو غيرها. يقرأ من بياناتك ولا يعدّلها.' },
    en: { h: 'AI integration', b: 'I connect your app to the model you choose: Claude, ChatGPT, Gemini or another. It only reads your data.' },
    items: ['Claude API'],
    // Offered, not yet in any of the five projects: shown without project squares.
    onRequest: ['ChatGPT', 'Gemini'],
  },
];

// Client quotes. Leave empty and the section is not rendered.
// Each item: { ar: { quote, name, role }, en: { quote, name, role } }
export const TESTIMONIALS = [];

// Real test files from the projects above. `ar`/`en` is the rule the test
// protects. `card` is the same rule told as a problem and its solution, in the
// words of the person who had it; components/Problems.jsx draws `scene`.
// StockTest has no card: the next section tells that story in full.
export const HERO_TESTS = [
  {
    file: 'ConcurrentBookingTest.php', project: 'booking',
    ar: 'إذا أكّد مشغّلان الموعد نفسه في الثانية نفسها، يخسر الثاني',
    en: 'If two operators confirm the same slot in the same second, the second one loses',
    card: {
      scene: 'slot',
      ar: { h: 'موعد واحد لزبونين', before: 'زبونان يطلبان الموعد نفسه في اللحظة نفسها، فيُحجز الموعد مرّتين.', after: 'يأخذ النظام الطلبين واحداً بعد الآخر. الأول يحجز الموعد، والثاني يُرفض طلبه.' },
      en: { h: 'One slot, two customers', before: 'Two customers ask for the same slot at the same moment, and it gets booked twice.', after: 'The system takes the two requests one after the other. The first gets the slot and the second is refused.' },
    },
  },
  {
    file: 'StockTest.php', project: 'diwan',
    ar: 'آخر قطعة في المخزون لا تُباع مرّتين',
    en: 'The last piece in stock can’t be sold twice',
  },
  {
    file: 'OrderHistoryTest.php', project: 'diwan',
    ar: 'سطر الطلب يبقى بعد سحب المنتج من الكتالوج',
    en: 'An order line stays after the product is retired',
    card: {
      scene: 'order',
      ar: { h: 'طلب قديم ضاع منه منتج', before: 'سحب قطعة من الكتالوج كان يمحوها من كل طلب سابق.', after: 'كل طلب يحتفظ بنسخة من اسم القطعة وصورتها، فيبقى كاملاً حتى بعد سحبها.' },
      en: { h: 'An old order with a missing item', before: 'Taking a piece out of the catalogue used to erase it from every past order.', after: 'Each order keeps its own copy of the piece’s name and photo, so it stays complete after the piece is gone.' },
    },
  },
  {
    file: 'DisbursementRecordTest.php', project: 'lamma',
    ar: 'من سجّل الصرف لا يستطيع اعتماده',
    en: 'Whoever recorded a disbursement can’t approve it',
    card: {
      scene: 'sign',
      ar: { h: 'موظف يوافق على صرفه بنفسه', before: 'شخص واحد يسجّل عملية صرف، ثم يعتمدها هو نفسه.', after: 'من سجّل العملية لا يستطيع اعتمادها، فلا بدّ من شخص ثانٍ. وبعد الاعتماد لا يُعدَّل السجل، ويُصحَّح بقيد مقابل.' },
      en: { h: 'Signing off your own payment', before: 'One person records a payment, then approves it themselves.', after: 'Whoever recorded it can’t approve it, so a second person has to. After approval the record is never edited. A counter-entry corrects it.' },
    },
  },
  {
    file: 'FieldRedactionTest.php', project: 'baydar',
    ar: 'الموظف لا تصله تكلفة المنتج في القائمة ولا في صفحته',
    en: 'Staff never receive a product’s cost, in the list or on its own page',
    card: {
      scene: 'cost',
      ar: { h: 'تكلفة مخفية يمكن قراءتها', before: 'التكلفة لا تظهر للموظف على الشاشة، لكنها تصل إلى متصفحه، ومن يفتح أدوات المتصفح يقرأها.', after: 'الخادم لا يرسل التكلفة إلى من لا يحقّ له رؤيتها، فلا يبقى في المتصفح شيء يُقرأ.' },
      en: { h: 'A hidden cost anyone could read', before: 'Staff don’t see the cost on screen, but it still reaches their browser. Anyone who opens the browser’s tools can read it.', after: 'The server never sends the cost to someone who isn’t allowed to see it, so there’s nothing in the browser to read.' },
    },
  },
  {
    file: 'PassageTest.php', project: 'diwan',
    ar: 'لا نقول إن القطعة تمرّ ما دامت خطوة على طريقها لم تُقَس',
    en: 'A piece is never said to get in while any step on the way is unmeasured',
    card: {
      scene: 'sofa',
      ar: { h: 'كنبة تعلق في المصعد', before: 'الكنبة تتّسع للغرفة، فيشتريها الزبون. ثم تعلق في المصعد أو عند منعطف الدرج.', after: 'يفحص المتجر الطريق إلى الغرفة خطوة خطوة، بهامش ٢ سم من كل جانب. وأضيق خطوة هي التي تقرّر، قبل الشراء.' },
      en: { h: 'A sofa stuck in the lift', before: 'The sofa fits the room, so the customer buys it. Then it sticks in the lift or at the turn of the stairs.', after: 'The shop checks the way to the room step by step, with a 2 cm margin on each side. The tightest step decides, before anyone pays.' },
    },
  },
  {
    file: 'OrphanGridSortTest.php', project: 'lamma',
    ar: 'شبكة الأيتام تُفرز بالفهرس دون filesort',
    en: 'The orphan grid sorts using the index, with no filesort',
    card: {
      scene: 'rows',
      ar: { h: 'صفحة تبطؤ كلما كبرت', before: 'الصفحة التي تُظهر الأقلّ كفالةً كانت تبطؤ كلّما زاد عدد الأيتام.', after: 'رتّبتُ فهرس قاعدة البيانات بترتيب الصفحة نفسه، فصارت تقرأ الصفوف جاهزة دون أن تفرز الجدول كله.' },
      en: { h: 'A page that slowed as it grew', before: 'The page that finds the least-funded children slowed down as more were added.', after: 'I ordered the database index the way the page sorts, so it reads rows already in order and never sorts the whole table.' },
    },
  },
];

// Working rules shown on the home page timeline. Every one of them is
// something a project in projects.js actually does — see the note on each.
export const PROCESS = {
  ar: [
    { h: 'العربية من أول يوم', b: 'أصمّم الصفحة للغتين معاً. بدّل اللغة وسترى الترتيب كله ينعكس، ويبقى السعر مقروءاً كما هو.' },
    { h: 'المخزون تحميه قاعدة البيانات', b: 'بقيت قطعة واحدة. اطلب ثلاثاً من أي مكان تختاره، وستصلك الإجابة نفسها.' },
    { h: 'لكل قاعدة مهمّة اختبار', b: 'قد يغيّر أحدهم رقماً بالخطأ بعد سنة. الاختبار يكتشف ذلك قبل أن يصل إلى زبائنك.' },
    { h: 'أحفظ المعلومة مرة واحدة', b: 'أحفظ تاريخ الميلاد فقط، والنظام يحسب العمر منه. حرّك السنة وسيتغيّر العمر وحده.' },
    { h: 'لا شيء يختفي من السجلّ', b: 'إذا أُلغيت دفعة معتمدة، تبقى في السجلّ ويُضاف تحتها سطر يعكسها. فتعرف دائماً ما الذي حدث.' },
    { h: 'سريع حتى حين تكبر بياناتك', b: 'الصفحة تطلب من قاعدة البيانات ما ستعرضه فقط، مهما زاد عدد السجلات.' },
  ],
  en: [
    { h: 'Arabic from day one', b: 'I design the page for both languages together. Switch the language and the whole layout turns round, while the price still reads correctly.' },
    { h: 'The database guards the stock', b: 'There’s one piece left. Order three from anywhere you like and you’ll get the same answer.' },
    { h: 'Every important rule has a test', b: 'A year from now someone may change a number by mistake. The test catches it before your customers do.' },
    { h: 'Each fact is saved once', b: 'I save only the date of birth, and the system works out the age. Move the year and the age follows.' },
    { h: 'Nothing disappears from the record', b: 'When an approved payment is cancelled, it stays in the record and a line reversing it is added below. You can always see what happened.' },
    { h: 'Fast even when your data grows', b: 'The page asks the database only for what it’s about to show, however many records there are.' },
  ],
};

// Experience / education timeline. Leave empty and the section is not rendered.
// Each item: { period: '2024 — 2026', ar: { h, org, b }, en: { h, org, b } }
export const TIMELINE = [];
