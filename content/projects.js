// Every line here is drawn from the project's own README and source.
// If a claim is not in the repo, it is not in this file.

export const PROJECTS = [
  {
    slug: 'diwan',
    shots: 'diwan',
    // The product page, not the catalogue: its top already carries both
    // verdicts — the room and the way in — which is the idea in one glance.
    cover: 'product',
    year: '2026',
    status: 'independent',
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Tailwind 4', 'Alpine.js', 'Pest', 'Claude API', 'Vercel'],
    repo: 'https://github.com/ahmedalhawajri89/diwan-e-commerce',
    demo: 'https://diwan-xi.vercel.app/',
    ar: {
      name: 'ديوان',
      kind: 'متجر أثاث عربي للسوق السعودي',
      tagline: 'يقيس الزبون غرفته والطريق إليها مرّة واحدة، وبعدها تخبره كل قطعة هل تتّسع وهل تصل.',
      summary:
        'الأثاث أكثر ما يفشل شراؤه أونلاين، والسبب بسيط. الكنبة عرضها 240 سم، والزبون لا يعرف هل 240 تناسبه، فتصل القطعة ولا تدخل من الباب. ديوان يجيب عن هذا السؤال في واجهة المتجر. يحفظ الزبون غرفته بعرضها وطولها، ويحفظ الطريق إليها: باب البيت، ثم المصعد أو الدرج، ثم درج الفيلا الداخلي. بعدها تقول له كل قطعة هل تتّسع لغرفته وهل تصل إليها، ولماذا. المتجر مبني للسوق السعودي: الأسعار بالريال وشاملة ضريبة القيمة المضافة، والفاتورة ضريبية مبسّطة برمز ZATCA، والتوصيل حسب المدينة بموعد يحجزه الزبون، ويُسجَّل سبب كل إرجاع. ويمكنك تجربة لوحة التحكم بحساب عرض يرى كل شيء ولا يستطيع تغيير شيء.',
      points: [
        {
          h: 'كيف يُحسب «هل تتّسع؟»',
          b: 'يجب أن تتّسع القطعة لأطول جدار، وألّا تأخذ أكثر من 60% من الأرضية، وأن يكون أحد أوجهها أقل من 80 سم حتى تمرّ من الباب. إذا خالفت أكثر من قاعدة، يرى الزبون أسوأها، وليس أوّل ما فُحص. والغرفة التي لا قياسات لها حالة تختلف عن المنتج الذي لا أبعاد له، والواجهة تفرّق بينهما.',
        },
        {
          h: 'فحص الطريق إلى البيت خطوة بخطوة',
          b: 'يبدأ الفحص بباب البيت، ثم المصعد ببابه وعربته، أو الدرج ومنعطفه، ثم درج الفيلا الداخلي. وتُقاس القطعة بالشكل الذي تصل به: مركّبة أو مفكّكة أو في صناديق. والحساب يميل إلى «لن تمر». هناك هامش 2 سم من كل جانب، وأسوأ خطوة هي التي تحدّد النتيجة ويُذكر اسمها. والخطوة التي لم تُقَس تظهر «لم تُفحص»، ولا تُحسب أنها تمر. وإذا لم تدخل القطعة المصعد ومرّت من البلكونة، يكون الجواب: بالرافعة.',
        },
        {
          h: 'الضريبة والفواتير والتوصيل في السعودية',
          b: 'الأسعار شاملة ضريبة القيمة المضافة 15%، والضريبة تُستخرج منها بدقّة الهللة، ويحفظ كل طلب النسبة التي بيع بها. ولا تحمل الفاتورة اسم «فاتورة ضريبية مبسّطة» ورمز ZATCA إلا إذا كان للمتجر رقم ضريبي واكتملت البيعة. قبل ذلك يصدر إيصال يذكر السبب. رسوم التوصيل ومدّة الإرجاع وأيام التوصيل يحدّدها المتجر من لوحته، وما لم يحدّده تقول الواجهة إنه يُتّفق عليه عند التواصل.',
        },
        {
          h: 'المخزون يُحسم في قاعدة البيانات',
          b: 'القرار لا يُترك لكود PHP. عند الشراء يُقفل صف المنتج بـ lockForUpdate داخل المعاملة نفسها التي تكتب الطلب، فلا يستطيع اثنان شراء آخر قطعة معاً. وإذا كان في السلة سطر غير متوفّر يفشل الطلب كله، فلا يُخصم شيء ولا يبقى طلب ناقص. وإلغاء الطلب يعيد المخزون مرّة واحدة فقط، مهما حُفظ الطلب بعدها.',
        },
        {
          h: 'مساعد يجيب من الكتالوج الحقيقي',
          b: '«اسأل ديوان» مبنيّ على Claude. يبحث في الكتالوج بأداتين للقراءة فقط، ويقترح حتى أربع قطع، ولا يعرض إلا ما أعادته الأدوات فعلاً، فلا يمكنه أن يخترع قطعة أو سعراً. ويعرف أيضاً هل تتّسع القطعة لغرفة الزائر وهل تصل إليها. وفي لوحة التحكم يكتب Claude مسودّة لوصف المنتج بالعربية والإنجليزية من بياناته وصورته، ويلتزم بما سُجّل عنه فقط. وعلى الميزتين اختبارات.',
        },
      ],
    },
    en: {
      name: 'Diwan',
      kind: 'Arabic-first furniture store for the Saudi market',
      tagline: 'The customer measures the room and the way in once. After that, every piece says whether it fits and whether it’ll get there.',
      summary:
        'Furniture is where online shopping fails most often, and the reason is simple. A sofa is 240 cm wide, the buyer can’t tell whether 240 cm will work, and the piece arrives and won’t go through the door. Diwan answers that question in the storefront. The customer saves the room’s width and length, and the way to it: the front door, the lift or the stairs, then a villa’s inner stairs. From then on every piece says whether it fits the room and whether it can get there, and why. The store is built for the Saudi market. Prices are in riyals and include VAT, invoices are simplified tax invoices with a ZATCA QR code, delivery is by city on a booked day, and every return records its reason. You can try the admin panel with a demo account that sees everything and can’t change anything.',
      points: [
        {
          h: 'How the fit check works',
          b: 'A piece has to fit the longest wall, take up no more than 60% of the floor, and have at least one side under 80 cm so it gets through a doorway. If it breaks more than one rule, the customer sees the worst one, not the first one checked. A room with no measurements and a product with no dimensions are different cases, and the interface tells them apart.',
        },
        {
          h: 'Checking the way in, step by step',
          b: 'It starts at the front door, then the lift’s door and car, or the stairs and their turn, then a villa’s inner stairs. A piece is checked at the size it’s delivered in: assembled, with parts off, or in boxes. The check leans towards “it won’t go”. There’s a 2 cm margin on each side, and the worst step decides the result and is named. A step nobody measured shows as unchecked and doesn’t count as a pass. If a piece won’t fit the lift but clears the balcony, the answer is: by hoist.',
        },
        {
          h: 'VAT, invoices and delivery in Saudi Arabia',
          b: 'Prices include 15% VAT. The tax is worked out from the price to the halala, and each order keeps the rate it was sold at. An invoice is only called a simplified tax invoice, with its ZATCA QR code, once the shop has a VAT number and the sale is complete. Before that, it’s a receipt that says why. The shop sets delivery fees, the return period and delivery days from its panel. Anything it hasn’t set, the storefront says will be agreed when you get in touch.',
        },
        {
          h: 'Stock is settled in the database',
          b: 'PHP code doesn’t make the call. At checkout the product row is locked with lockForUpdate inside the same transaction that writes the order, so two customers can’t both get the last piece. If one line in the cart is unavailable, the whole order fails: nothing is deducted and no half-order is left. Cancelling puts the stock back exactly once, however often the order is saved afterwards.',
        },
        {
          h: 'An assistant that answers from the real catalogue',
          b: '“Ask Diwan” is built on Claude. It searches the catalogue with two read-only tools, suggests up to four pieces, and only shows pieces those tools actually returned, so it can’t make up a product or a price. It also knows whether a piece fits the visitor’s room and whether it can get there. In the admin panel, Claude drafts a product description in Arabic and English from the product’s details and photo, and sticks to what was recorded. Both features have tests.',
        },
      ],
    },
  },

  {
    slug: 'booking',
    shots: 'booking',
    cover: 'board',
    year: '2026',
    status: 'independent',
    stack: ['Laravel 12', 'MySQL', 'Vue 3.5', 'Vite 6', 'Tailwind 4', 'Pinia', 'PHPUnit', 'Vitest', 'Playwright', 'PHP 8.2', 'Sanctum', 'REST API', 'Claude API', 'Chart.js'],
    repo: 'https://github.com/ahmedalhawajri89/waeda-booking',
    demo: 'https://waeda-booking.vercel.app/',
    // The demo opens in the reader's language: Waeda reads ?lang=ar|en.
    demoLang: true,
    ar: {
      name: 'وعدة',
      kind: 'منصة حجز مواعيد للمنشآت الخدمية',
      tagline: 'العميل يحجز من جواله دون حساب، والموعد المحجوز لا يبقى فارغاً.',
      summary:
        'منصة حجز عربية للعيادات والصالونات ومراكز التدريب والخدمات المنزلية والمطاعم والملاعب. لكل منشأة صفحة حجز باسمها. العميل يحجز برقم جواله دون أن ينشئ حساباً، والمنشأة تدير يومها من لوحة واحدة. ما يكلّف هذه المنشآت فعلاً هو غياب العملاء أكثر من قلّة الحجوزات. لذلك يذكّر مساعد الحضور العميل ويطلب منه التأكيد، ويعرض الموعد الملغى على قائمة الانتظار. والمنصة تعمل كمنتج حقيقي: الأوقات والتعارض والأسعار وساعات العمل تُحسب بقواعد حقيقية، ويفرضها الخادم، وعليها اختبارات.',
      points: [
        {
          h: 'كيف تُحسب الأوقات ويُمنع التعارض',
          b: 'تعتمد الأوقات الحرّة على مدّة الخدمة وفاصلها، والمختص أو المكان المحجوز، ونافذة يوم العمل (وقد تعبر منتصف الليل)، والفترات الخاصة، وأوقات الصلاة. وعند الحجز يقفل الـ API صف المورد ويفحص التداخل داخل المعاملة التي تكتب الحجز. فإذا أكّد مشغّلان الموعد نفسه في الثانية نفسها، يخسر الثاني دائماً. وهناك اختبار بجلستين حقيقيتين يثبت ذلك.',
        },
        {
          h: 'مساعد الحضور يتعامل مع الغياب',
          b: 'يصل العميلَ تذكير يطلب منه الرد بـ 1 للتأكيد أو 2 للإلغاء أو 3 للتأجيل. ويقدّر المساعد احتمال غيابه من سجلّه هو، ويشرح التقدير بكلام واضح. والردود التي لم يفهمها تذهب إلى صندوق يتولّاه الفريق، والموعد الملغى يُعرض على قائمة الانتظار. أما الردود الحرّة مثل «خليها بكرة بعد المغرب» فيقرؤها نموذج لغوي إن كان مُعدّاً، وإلا فقوائم كلمات. ولا يصل إلى النموذج اسم العميل ولا جواله.',
        },
        {
          h: 'بلا حساب، والتحقق من الجوال على الخادم',
          b: 'رقم الجوال هو هوية العميل، لذلك يصدر الخادم رمز التحقق ويفحصه بنفسه. للعميل خمس محاولات خلال عشر دقائق. ثم يحصل على رمز يثبت هذا الرقم لهذه المنشأة تسعين يوماً، فإذا عاد من الجهاز نفسه حجز دون رمز. وصفحة إدارة الحجز تُفتح برابط سرّي عشوائي يُخزَّن مجزّأً، أو برقم الجوال كاملاً مع إثباته.',
        },
        {
          h: 'مبنية للمنطقة',
          b: 'قد يبدأ الدوام 16:00 وينتهي 02:00، فيُحسب موعد الواحدة ليلاً من مساء اليوم السابق. ساعات رمضان تتبع تقويم أم القرى، وأوقات الصلاة تُحجب تلقائياً لعشرين مدينة، وهناك فلتر للمختصات والمختصين. وصفحات العميل تعمل على ساعة المنشأة، وليس على ساعة جهاز الزائر.',
        },
      ],
    },
    en: {
      name: 'Waeda',
      kind: 'Appointment booking for service businesses',
      tagline: 'Customers book from their phone without an account, and booked slots don’t sit empty.',
      summary:
        'An Arabic-first booking platform for clinics, salons, training centres, home services, restaurants and courts. Each business gets its own booking page. Customers book with their phone number and don’t need an account, and the business runs its day from one console. No-shows cost these businesses more than a lack of bookings does. So an appointment guard reminds the customer, asks them to confirm, and offers a cancelled slot to the waitlist. It’s a working product: availability, conflicts, pricing and opening hours are calculated from real rules, enforced on the server and covered by tests.',
      points: [
        {
          h: 'How free times are found and clashes blocked',
          b: 'Free times come from the service length and its buffer, the person or place being booked, the business-day window (which can cross midnight), special periods and prayer pauses. When a booking is written, the API locks the resource row and checks for overlaps inside the same transaction. If two operators confirm the same slot in the same second, the second one always loses. A test with two live connections proves it.',
        },
        {
          h: 'An appointment guard for no-shows',
          b: 'The customer gets a reminder: reply 1 to confirm, 2 to cancel or 3 to move. The guard estimates the no-show risk from that customer’s own history and explains it in plain words. Replies it can’t read go to an inbox for the team, and a cancelled slot is offered to the waitlist. Free-form replies like «خليها بكرة بعد المغرب» are read by a language model if one is configured, and by word lists if not. The model never sees the customer’s name or phone.',
        },
        {
          h: 'No account, and the phone is verified on the server',
          b: 'The phone number is the customer’s identity, so the server issues the code and checks it itself. There are five attempts within ten minutes. Then a token proves that number to that business for 90 days, so a returning guest on the same device can book without a code. The manage page only opens with a random secret link, stored hashed, or with the full phone number plus its proof.',
        },
        {
          h: 'Built for the region',
          b: 'A day can open at 16:00 and close at 02:00, so a 01:00 booking belongs to the evening before. Ramadan hours follow the Umm al-Qura calendar, prayer pauses are worked out for 20 cities, and there’s a filter for female or male specialists. Guest pages run on the business’s clock, not the visitor’s device.',
        },
      ],
    },
  },

  {
    slug: 'baydar',
    shots: 'baydar',
    // The owner's dashboard: net profit after every cost, first, against the
    // previous period. The product's whole idea on one screen, in high definition.
    cover: 'dashboard',
    year: '2026',
    // Public repository under a proprietary licence (read and evaluate only),
    // so not labelled open source. Started as "Opsight"; renamed in 2026-11.
    status: 'public',
    main: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Next.js 16', 'React 19', 'Tailwind 4'],
    stack: ['Next.js 16', 'React 19', 'Tailwind 4', 'GSAP', 'TanStack Query', 'Recharts', 'Laravel 12', 'PHP 8.2', 'Sanctum', 'REST API', 'MySQL / TiDB', 'Claude API', 'Pest', 'Vitest', 'Playwright', 'Larastan'],
    repo: 'https://github.com/ahmedalhawajri89/Baydar',
    // Demo mode: one-click sign-in for each role, restored from a snapshot nightly.
    demo: 'https://baydar-demo.vercel.app/',
    ar: {
      name: 'بيدر',
      kind: 'منصة ربحية للتجّار الإلكترونيين في الخليج',
      tagline: 'متجرك يعرض لك مبيعاتك، وبيدر يحسب كم ربحت منها فعلاً.',
      summary:
        'تاجر سلة أو زد يرى مبيعاته في لوحة متجره، لكن ما يحدّد ربحه موجود خارجها: رسوم الدفع وعمولة المنصة والشحن، والإيجار والرواتب، والنقد الذي سيبقى معه، والمنتج الذي سينفد. بيدر يجمع الطلبات من سلة وزد وشوبيفاي وووكومرس وملفات Excel وربط API. ثم يطرح منها كل تكلفة ليصل إلى الربح الحقيقي لكل طلب. ويتوقّع النقد لثلاثة عشر أسبوعاً، والمخزون حتى نفاده، ويرسل موجزاً كل صباح. أما مساعده «اسأل بيدر» فيشرح الأرقام بالعربية، لكنه لا يحسب المال بنفسه. لكل دور من الأدوار الأربعة ما يخصّه، وكل شركة معزولة عن غيرها. وللمنتج صفحة عامة، وأسعار وباقات يفرضها الخادم.',
      points: [
        {
          h: 'الربح الحقيقي، طلباً بطلب',
          b: 'رسوم الدفع لكل طريقة، ومنها التقسيط عبر تابي وتمارا، وعمولة القناة وتكلفة الشحن، كلها تُثبَّت على الطلب لحظة حدوثها. بهذا يظهر هامش المساهمة بين مجمل الربح وصافيه، وإذا تغيّرت النسبة غداً تبقى أرقام اليوم كما هي. المبالغ مخزّنة DECIMAL في قاعدة البيانات، وتُعالَج كنصوص bcmath في PHP، فلا توجد أعداد عشرية تقريبية.',
        },
        {
          h: 'من كل مكان يبيع فيه التاجر',
          b: 'سلة وزد عبر OAuth وأحداث موقَّعة، وشوبيفاي وووكومرس بالطريقة التي تُضبط بها المتاجر فعلاً. وهناك API عام بمفاتيح، واستيراد Excel يقرأ أسماء الأعمدة بالعربية والإنجليزية. والطلب الواحد يُسجَّل مرّة واحدة فقط، مهما تعدّدت الطرق التي وصل منها.',
        },
        {
          h: 'مساعد ذكي لا يحسب المال بنفسه',
          b: '«اسأل بيدر» يعمل على Claude، ويقرأ الأرقام عبر أدوات ينفّذها الخادم بصلاحيات من سأل. لذلك لا يرى الموظف التكلفة حتى لو سأل عنها. ويظهر بجانب كل رقم في الجواب مصدره. ولكل باقة عدد محدّد من الأسئلة في الشهر، وسقف للاستهلاك لا يمكن تجاوزه.',
        },
        {
          h: 'كل دور وكل شركة يرى بياناته فقط',
          b: 'المالك والمدير والمحلّل والموظف تحكمهم قرابة خمسين صلاحية، تفحصها السياسات على الخادم. والحقل الذي لا يحقّ للدور رؤيته، كالتكلفة والهامش، يُحذف من الاستجابة نفسها. وكل استعلام مقيّد بشركته، وهناك اختبار يمرّ على كل مسار في النظام ويتأكّد أن الشركة لا تجد شيئاً يخصّ شركة أخرى.',
        },
      ],
    },
    en: {
      name: 'Baydar',
      kind: 'Profit platform for Gulf online merchants',
      tagline: 'Your store shows you what you sold. Baydar works out what you actually made.',
      summary:
        'A merchant on Salla or Zid sees their sales on the store’s dashboard, but what decides their profit sits outside it: payment fees, the platform’s commission and shipping, rent and salaries, the cash they’ll have left, and the product that’s about to run out. Baydar pulls in orders from Salla, Zid, Shopify, WooCommerce, Excel files and an API. It takes every cost off them to reach the real profit on each order. It forecasts cash thirteen weeks ahead and stock until it runs out, and sends a brief every morning. Its assistant, Ask Baydar, explains the figures in Arabic but never does the money arithmetic itself. Each of the four roles sees only its own part, and every company is kept apart from the others. The product has a public page, with prices and plans the server enforces.',
      points: [
        {
          h: 'The real profit, order by order',
          b: 'Payment fees for each method, including Tabby and Tamara instalments, plus channel commission and the carrier’s charge, are fixed on the order when they happen. That puts contribution margin between gross and net profit, and if a rate changes tomorrow, today’s figures stay as they are. Amounts are stored as DECIMAL in the database and handled as bcmath strings in PHP. No floats.',
        },
        {
          h: 'From everywhere the merchant sells',
          b: 'Salla and Zid connect through OAuth and signed webhooks, and Shopify and WooCommerce the way real stores are actually set up. There’s also a public API with keys, and an Excel import that reads column names in Arabic or English. An order is only recorded once, however many ways it arrives.',
        },
        {
          h: 'An AI assistant that doesn’t do the maths',
          b: 'Ask Baydar runs on Claude. It reads the figures through tools the server runs with the asker’s own permissions, so staff can’t see a cost even if they ask for it. Every figure in an answer shows its source next to it. Each plan has a set number of questions a month, and a spending cap that can’t be exceeded.',
        },
        {
          h: 'Each role and each company sees only its own data',
          b: 'Owner, manager, analyst and staff come down to some fifty abilities, checked by policies on the server. A field a role isn’t allowed to see, such as cost or margin, is removed from the response itself. Every query is scoped to its company, and a test goes through every route in the system to check that one company can’t find anything belonging to another.',
        },
      ],
    },
  },

  {
    slug: 'takharruj',
    shots: 'grad',
    // The "project journey" home: the whole idea in one picture.
    cover: 'home',
    year: '2026',
    status: 'independent',
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Vanilla JS', 'Yajra DataTables', 'PHPUnit', 'Laravel Excel', 'Sanctum', 'Next.js 14', 'React 18', 'Tailwind 3'],
    repo: 'https://github.com/ahmedalhawajri89/takharruj',
    // Demo mode: one-click sign-in as student, supervisor or admin, reset nightly.
    demo: 'https://takharruj.vercel.app/',
    ar: {
      name: 'تخرُّج',
      kind: 'منصة إدارة مشاريع التخرج',
      tagline: 'المشروع من الفكرة حتى الدرجة، ولكل دور لوحته بالعربية والإنجليزية.',
      summary:
        'مشاريع التخرج تُدار عادةً بجداول إكسل ورسائل بريد وأوراق، فلا يجد أحد جواباً واحداً عن أسئلة مثل «أي المجموعات بلا مشرف؟» و«أي المراحل تأخّرت؟» و«متى مناقشة فريقي ومن في لجنتها؟». هذه المنصة تجمع ذلك في مكان واحد. الطالب يرى المرحلة التي وصلها فريقه على مسار المشروع، والمشرف يراجع ويقيّم، والإدارة تجدول المناقشات وتتابع الفصل كله.',
      points: [
        {
          h: 'ثلاثة أدوار، ولكلٍّ مساحته',
          b: 'لكلّ من الطالب والمشرف والإدارة حارس مصادقة ومجموعة مسارات منفصلة، فلا يرى أحد إلا ما يخصّه. ونقاش الفريق الخاص لا يصل إلى المشرف ولا إلى الإدارة. اللوحات الثلاث تعمل بالعربية والإنجليزية، واللغة التي يختارها المستخدم في الموقع تبقى معه في لوحته.',
        },
        {
          h: 'المناقشات بلجانها ومحاضرها',
          b: 'يقترح مخطِّط أسبوعي موعداً وقاعة لكل مشروع مكتمل. وتتكوّن اللجنة من أكثر من ممتحن ولها رئيس، ويرفع قائد الفريق عرضه التقديمي قبل الموعد. وبعد المناقشة يصدر محضر جاهز للطباعة، ودرجة نهائية تجمع درجات اللجنة، مع وزن اختياري لدرجة المشرف.',
        },
        {
          h: 'تحديث حيّ دون إعادة تحميل',
          b: 'الإشعارات وأرقام الشريط الجانبي تتحدّث وحدها، ورسائل النقاش تُرسل وتصل وتُحذف دون مغادرة الصفحة. ورفع الملفات يعرض شريط تقدّم يمكن إلغاؤه. وكل حذف أو قرار يطلب التأكيد في نافذة واحدة داخل التطبيق، وليس عبر confirm() الخاص بالمتصفّح.',
        },
        {
          h: 'نسخة عرض تجرَّب بنقرة',
          b: 'في وضع العرض تجد أزرار «جرّب كطالب / مشرف / مسؤول» دون تسجيل. وهناك حماية تمنع أي تصرّف يخرّب النسخة على الزائر التالي. وتُعاد البيانات كل ليلة من لقطة محفوظة، مع إزاحة التواريخ حتى تبقى المواعيد قريبة.',
        },
      ],
    },
    en: {
      name: 'Takharruj',
      kind: 'Graduation project management platform',
      tagline: 'A project from first idea to final grade, with a dashboard for each role in Arabic and English.',
      summary:
        'Graduation projects are usually run on spreadsheets, email threads and paper, so nobody has one answer to "which groups have no supervisor yet?", "which milestones are overdue?" or "when is my team’s defense, and who’s on the committee?". This platform keeps all of it in one place. Students see which step their team has reached on the project path, supervisors review and grade, and the department schedules defenses and follows the whole term.',
      points: [
        {
          h: 'Three roles, each with its own space',
          b: 'Students, supervisors and admins each have their own auth guard and route group, so everyone sees only their own part. A team’s private chat never reaches the supervisor or the admin. All three dashboards work in Arabic and English, and the language a user picks on the site carries through to their dashboard.',
        },
        {
          h: 'Defenses with committees and minutes',
          b: 'A weekly planner suggests a slot and a room for each completed project. Each committee has several examiners and a chair, and the team leader uploads the presentation before the defense. Afterwards there are printable defense minutes, and a final grade that combines the committee’s marks, with an optional weight for the supervisor’s.',
        },
        {
          h: 'Live updates, no reload',
          b: 'Notifications and sidebar counts update by themselves, and chat messages are sent, received and deleted without leaving the page. File uploads show a progress bar you can cancel. Every delete or decision asks for confirmation in one in-app dialog, not the browser’s confirm().',
        },
        {
          h: 'A demo copy you can try in one click',
          b: 'In demo mode the sign-in page offers "try as student / supervisor / admin" with no account. A guard blocks anything that would spoil the copy for the next visitor. Every night the data is restored from a snapshot, with dates shifted so deadlines stay current.',
        },
      ],
    },
  },

  {
    slug: 'lamma',
    shots: 'lamma',
    // The site as a visitor first meets it, captured in high definition
    // (hd in scripts/shots.config.mjs). The transparency page used to be the
    // cover, but it is already a step of the case study's tour, so the page
    // opened on a screen it then showed again.
    cover: 'home',
    year: '2026',
    status: 'independent',
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Bootstrap 5', 'Vue 3', 'Sanctum', 'Pest', 'Playwright', 'Pinia', 'Tailwind 4', 'Chart.js', 'Vitest', 'Larastan', 'Spatie Permission', 'REST API'],
    repo: 'https://github.com/ahmedalhawajri89/Lamma',
    demo: 'https://lamma-sponsorship.vercel.app/',
    ar: {
      name: 'لمّة',
      kind: 'منصة كفالة أيتام',
      tagline: 'كل رقم منشور يُحسب من قاعدة البيانات، ولا يُكتب أي رقم في الصفحة يدوياً.',
      summary:
        'أغلب مواقع التبرّع تطلب منك أن تثق بها. هذه المنصة مبنيّة بحيث لا تحتاج إلى ذلك. أنت تكفل طفلاً معروفاً باسمه وقصّته وملفّه الموثَّق، ولا تتبرّع لجهة مجهولة. ويصلك تقرير مصوَّر كل ثلاثة أشهر. وأرقام الإنفاق التي تقرؤها هي نفسها التي يقرؤها أي شخص آخر، وهي محسوبة من قاعدة البيانات. وهذا المبدأ مفروض في مخطط قاعدة البيانات نفسه.',
      points: [
        {
          h: 'قيد فريد جزئي في MySQL رغم أنها لا تدعمه',
          b: 'لا يجوز أن يكفل الكافل الطفل نفسه مرّتين في الوقت نفسه، لكن يجب أن يستطيع العودة بعد الإلغاء. القيد الفريد العادي يمنع هذه العودة، وMySQL لا تدعم الفهارس الجزئية. لذلك بنيت القيد على عمود مولَّد، فيخرج الصف الملغى من القيد تلقائياً.',
        },
        {
          h: 'مفتاح idempotency فريد على المدفوعات',
          b: 'قد يضغط الكافل «ادفع» مرّتين، وقد تعيد بوّابة الدفع إرسال الويبهوك. في الحالتين يمنع المحرّك نفسه الشحن المكرّر، فلا يعتمد الأمر على انضباط الكود.',
        },
        {
          h: 'تاريخ الميلاد يُخزَّن، والعمر يُحسب منه',
          b: 'عمود العمر يصبح خاطئاً في اليوم التالي لكتابته. التاريخ هو الحقيقة الثابتة، والعمر يُشتق منه.',
        },
        {
          h: 'أربع أعين على الصرف',
          b: 'من سجّل عملية الصرف لا يستطيع اعتمادها بنفسه، والسياسة تفحص ذلك في الكود، فالواجهة وحدها لا تكفي. والعملية المعتمَدة لا تُعدَّل، وإنما تُعكَس بقيد مضاد.',
        },
      ],
    },
    en: {
      name: 'Lamma',
      kind: 'Orphan sponsorship platform',
      tagline: 'Every published number is calculated from the database. None is typed into the page by hand.',
      summary:
        'Most donation sites ask you to trust them. This one is built so you don’t have to. You sponsor a named child, with their story and a verified file. Every three months you get a photo report. The spending figures you read are the same ones anyone else reads, calculated from the database. That principle is enforced in the database schema itself.',
      points: [
        {
          h: 'A partial unique constraint in MySQL, which has none',
          b: 'A sponsor mustn’t sponsor the same child twice at once, but has to be able to come back after cancelling. A plain unique constraint would block that, and MySQL has no partial indexes. So I built the constraint on a generated column, and cancelled rows drop out of it automatically.',
        },
        {
          h: 'idempotency_key is unique on payments',
          b: 'A sponsor might click "pay" twice, or the gateway might retry its webhook. Either way, the database engine itself blocks the duplicate charge, so it doesn’t depend on code discipline.',
        },
        {
          h: 'date_of_birth is stored, age is derived',
          b: 'An age column is wrong the day after you write it. The date is the fact, and the age is worked out from it.',
        },
        {
          h: 'Four eyes on every disbursement',
          b: 'Whoever recorded a disbursement can’t approve it, and a policy checks that in code, because the interface alone isn’t enough. An approved record is never edited. It’s reversed with a counter-entry.',
        },
      ],
    },
  },
];

export const PROFILE = {
  name: { ar: 'أحمد الحواجري', en: 'Ahmed Al-Hawajri' },
  role: {
    ar: 'مطوّر Laravel وPHP',
    en: 'Laravel & PHP Developer',
  },
  location: { ar: 'غزة، فلسطين', en: 'Gaza, Palestine' },
  lede: {
    ar: 'أبني أنظمة حجز ومتاجر إلكترونية ولوحات تحكم بالعربية والإنجليزية، بـ Laravel وMySQL في الخلفية وVue 3 في الواجهة.',
    en: 'I build booking systems, online stores and admin dashboards in Arabic and English, with Laravel and MySQL on the back end and Vue 3 on the front.',
  },
  links: {
    github: 'https://github.com/ahmedalhawajri89',
    linkedin: 'https://www.linkedin.com/in/ahmedalhawajri/',
    whatsapp: 'https://wa.me/972599520085',
    email: 'ahmedalhawajri89@gmail.com',
  },
};
