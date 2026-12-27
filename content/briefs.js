// The case study as a client reads it: who the product is for, what was wrong
// before it, the product walked once through its real screens, and what was
// handed over. content/stories.js keeps the engineering; this file keeps the
// plain language. Same rule as the rest of content/: every sentence is backed
// by the project's own README, docs or source, and each figure says where it
// was counted. `journey[].shot` is a page key from content/shots/<folder>.json.

export const BRIEFS = {
  diwan: {
    // tests/: 510 it()/test() definitions (pest lists 524 cases once data sets expand)
    tests: 510,
    journey: [
      {
        shot: 'catalogue',
        ar: { h: 'قِس غرفتك مرّة', b: 'يحفظ الزبون عرض غرفته وطولها مرّة واحدة. بعدها تظهر على كل قطعة في المجموعة كلمة واحدة: تتّسع، أو ضيّقة، أو لا تتّسع.' },
        en: { h: 'Measure once', b: 'The customer saves the room’s width and length once. After that, every piece in the catalogue shows one word: fits, tight, or won’t fit.' },
      },
      {
        shot: 'product',
        ar: { h: 'هل تتّسع، ولماذا', b: 'صفحة القطعة تقول هل تتّسع ولماذا، ومعها رسم بالمقياس بجانب شخص طوله 175 سم، فيرى الزبون حجمها الحقيقي.' },
        en: { h: 'Does it fit, and why', b: 'The product page says whether it fits and why. A scale drawing puts it next to a 175 cm person, so the customer can see the real size.' },
      },
      {
        shot: 'way-in',
        ar: { h: 'طريقها إلى بيتك', b: 'يضيف الزبون الباب، والمصعد أو الدرج، والبلكونة. فتقول له القطعة هل تصل، أو أين ستعلق، أو أنها تحتاج رافعة.' },
        en: { h: 'The way in', b: 'The customer adds the door, the lift or stairs, and the balcony. The piece then says whether it gets there, where it would get stuck, or that it needs a hoist.' },
      },
      {
        shot: 'checkout',
        ar: { h: 'التوصيل والدفع', b: 'يختار الزبون مدينته فتُضاف رسوم توصيلها فوراً. ثم يحجز يوم التوصيل، صباحاً أو مساءً. والدفع عند الاستلام.' },
        en: { h: 'Delivery and payment', b: 'Picking a city adds its delivery fee straight away. Then the customer books a delivery day, morning or evening. Payment is cash on delivery.' },
      },
      {
        shot: 'invoice',
        ar: { h: 'فاتورة نظامية', b: 'بعد التسليم تصدر فاتورة ضريبية مبسّطة برمز ZATCA. ويطلب الزبون الإرجاع من صفحة الطلب مع ذكر السبب، ويُسأل مرّة واحدة: هل دخلت القطعة؟' },
        en: { h: 'A proper invoice', b: 'After delivery comes a simplified tax invoice with its ZATCA QR code. Returns are requested from the order page with a reason. The customer is asked once: did it get in?' },
      },
      {
        shot: 'adm-order',
        ar: { h: 'جهة المتجر', b: 'يرى فريق المتجر سجلّ الطلب وطريق القطعة إلى بيت الزبون قبل أن تخرج السيارة، فيعرف السائق ما ينتظره.' },
        en: { h: 'The shop’s side', b: 'The team sees the order’s history and the way into the customer’s home before the van leaves, so the crew knows what they’re walking into.' },
      },
    ],
    ar: {
      hook: 'متجر أثاث يخبرك قبل الدفع: هل تتّسع الكنبة لغرفتك، وهل تمرّ من باب بيتك.',
      story: {
        h: 'تعجبك الكنبة، لكن هل تدخل من الباب؟',
        p: 'تطلب كنبة من الإنترنت، فتصل إلى البيت ثم لا تدخل من الباب، أو تعلق عند منعطف الدرج. بنيت ديوان ليظهر هذا للزبون قبل أن يدفع.',
        rows: [
          ['صورة ومقاس بالسنتيمتر، والباقي تخمين.', 'يكتب الزبون مقاس غرفته مرّة واحدة، فتظهر على كل قطعة كلمة: تتّسع، أو ضيّقة، أو لا تتّسع.'],
          ['القطعة تناسب الغرفة، لكنها لا تدخل المصعد.', 'يُفحص الباب والمصعد والدرج أيضاً، ويعرف الزبون أين ستعلق القطعة.'],
          ['المتجر يعد بموعد ورسوم توصيل قبل أن يعرفها.', 'تظهر رسوم التوصيل عند اختيار المدينة، ويحجز الزبون اليوم الذي يناسبه.'],
        ],
      },
      delivered: [
        'متجر حيّ، ولوحة إدارة يمكن دخولها بحساب تجريبي يرى كل شيء ولا يغيّر شيئاً.',
        'بالعربية والإنجليزية. لكل صفحة رابطان، والعربية هي الافتراضية.',
        '510 اختبارات آلية تعمل مع كل تعديل، ولا يُنشر الموقع إلا بعد نجاحها.',
        'فاتورة ضريبية برمز QR حسب المرحلة الأولى من متطلبات ZATCA. المرحلة الثانية لم تُنجز بعد.',
      ],
    },
    en: {
      hook: 'A furniture store that tells you, before you pay, whether the sofa fits your room and gets through your door.',
      story: {
        h: 'You like the sofa. Will it get through the door?',
        p: 'You order a sofa online. It arrives, and it won’t go through the door, or it gets stuck at the turn of the stairs. I built Diwan so the buyer finds that out before paying.',
        rows: [
          ['A photo, a size in centimetres, and a guess.', 'The customer enters the room size once. Every piece then shows one word: fits, tight, or won’t fit.'],
          ['It fits the room but not the lift.', 'The door, the lift and the stairs are checked too, and the customer sees where it would get stuck.'],
          ['The shop promises a fee and a delivery date before it knows them.', 'The delivery fee appears when the customer picks a city, and they book the day that suits them.'],
        ],
      },
      delivered: [
        'A live shop. The admin panel is open through a demo account that can see everything but can’t save anything.',
        'Arabic and English. Every page has two addresses, and Arabic is the default.',
        '510 automated tests run on every change, and the site only deploys once they pass.',
        'A tax invoice with a QR code, following phase one of ZATCA’s requirements. Phase two isn’t done yet.',
      ],
    },
  },

  booking: {
    // api/tests: 217 PHPUnit methods; `npx vitest list`: 197
    tests: 414,
    journey: [
      {
        shot: 'register',
        ar: { h: 'صفحة المنشأة', b: 'تختار المنشأة قطاعها من ستة قطاعات جاهزة، فتظهر صفحة الحجز الخاصة بها في الحال.' },
        en: { h: 'Your booking page', b: 'The business picks one of six ready-made sectors, and its own booking page is set up on the spot.' },
      },
      {
        shot: 'book',
        ar: { h: 'الحجز من الجوال', b: 'يختار العميل الخدمة والمختص واليوم والوقت، ثم يؤكّد الحجز برقم جواله. لا حاجة إلى حساب.' },
        en: { h: 'Book from the phone', b: 'The customer picks a service, a specialist, a day and a time, then confirms with a phone number. No account needed.' },
      },
      {
        shot: 'board',
        ar: { h: 'اليوم على لوحة واحدة', b: 'لكل مختص عمود، وخط يشير إلى الوقت الحالي. وفيها قائمة بما يحتاج تصرّفاً، ويُنقل الموعد بسحبه.' },
        en: { h: 'The day on one board', b: 'Each specialist has a column, and a line marks the current time. There’s a list of what needs action, and you move a booking by dragging it.' },
      },
      {
        shot: 'guard',
        ar: { h: 'مساعد الحضور', b: 'يذكّر العميل بموعده، فيردّ 1 للتأكيد أو 2 للإلغاء أو 3 للتأجيل. وإذا أُلغي موعد، يُعرض على قائمة الانتظار.' },
        en: { h: 'The appointment guard', b: 'It reminds the customer, who replies 1 to confirm, 2 to cancel or 3 to move. If a slot is cancelled, it’s offered to the waitlist.' },
      },
      {
        shot: 'bookings',
        ar: { h: 'الحجوزات والعملاء', b: 'جداول يمكن فرزها وتصفيتها، ولكل عميل سجلّه ونسبة غيابه.' },
        en: { h: 'Bookings and customers', b: 'Tables you can sort and filter. Each customer has a history and a no-show rate.' },
      },
      {
        shot: 'analytics',
        ar: { h: 'الشهر بالأرقام', b: 'الإشغال، والإيراد، ونسبة الغياب والإلغاء. ويظهر الطلب موزّعاً على ساعات اليوم.' },
        en: { h: 'The month in numbers', b: 'Occupancy, revenue, and no-show and cancellation rates. Demand is shown across the hours of the day.' },
      },
    ],
    ar: {
      hook: 'نظام مواعيد للعيادات والصالونات. الزبون يحجز من جواله، والنظام يذكّره بموعده حتى لا يضيع.',
      story: {
        h: 'الموعد محجوز، والزبون لم يأتِ',
        p: 'حين لا يأتي الزبون يضيع الوقت، ولا أحد يعوّض العيادة أو الصالون عنه. بنيت وعدة ليؤكّد الزبون حضوره قبل الموعد، ويأخذ مكانه شخص آخر إذا ألغى.',
        rows: [
          ['يغيب الزبون ويبقى الموعد فارغاً.', 'يصله تذكير ويردّ برقم واحد ليؤكّد أو يلغي أو يؤجّل. وإذا ألغى، يُعرض الموعد على من ينتظر.'],
          ['شخصان يحجزان الوقت نفسه في اللحظة نفسها.', 'الأول يأخذ الموعد، وحجز الثاني لا يُقبل.'],
          ['برامج الحجز لا تعرف رمضان ولا أوقات الصلاة.', 'الدوام يتبع ساعات رمضان وأوقات الصلاة، ويمكن أن يمتدّ بعد منتصف الليل.'],
        ],
      },
      delivered: [
        'تجربة حيّة دون تسجيل، وزرّ واحد يدخلك لوحة التحكم بحساب تجريبي.',
        '217 اختباراً آلياً للخادم و197 للواجهة، وجولة آلية تمرّ على كل شاشة.',
        'ستة قطاعات جاهزة. وحجب أوقات الصلاة في عشرين مدينة، وساعات رمضان بتقويم أم القرى.',
        'باقات مجانية وأساسية واحترافية، مع تجربة 14 يوماً.',
      ],
    },
    en: {
      hook: 'Appointment booking for clinics and salons. Customers book from their phone, and the system reminds them so the slot isn’t wasted.',
      story: {
        h: 'The slot was booked. Nobody came.',
        p: 'When a customer doesn’t show up, the time is gone and nobody pays the clinic or salon for it. I built Waeda so customers confirm before the appointment, and someone else gets the slot if they cancel.',
        rows: [
          ['The customer doesn’t come and the slot sits empty.', 'They get a reminder and reply with one number to confirm, cancel or move. If they cancel, the slot is offered to someone waiting.'],
          ['Two people book the same time in the same second.', 'The first one gets it, and the second booking is refused.'],
          ['Booking tools don’t know Ramadan or prayer times.', 'Opening hours follow Ramadan and prayer times, and can run past midnight.'],
        ],
      },
      delivered: [
        'A live demo with no sign-up, and one button that takes you into the console on a demo account.',
        '217 automated tests for the server and 197 for the interface, plus an automated run through every screen.',
        'Six ready-made sectors. Prayer pauses for 20 cities, and Ramadan hours dated by Umm al-Qura.',
        'Free, Basic and Pro plans, with a 14-day trial.',
      ],
    },
  },

  takharruj: {
    // README; `php artisan test --list-tests`: 481
    tests: 481,
    journey: [
      {
        shot: 'sup-requests',
        ar: { h: 'الفكرة والموافقة', b: 'يقترح الفريق مشروعه أو يختاره من قائمة القسم، والمشرف يقبل أو يرفض أو يطلب تعديلاً.' },
        en: { h: 'Idea and approval', b: 'The team proposes a project or picks one from the department’s list. The supervisor accepts it, rejects it or asks for changes.' },
      },
      {
        shot: 'stu-dash',
        ar: { h: 'أين وصل مشروعي', b: 'يرى الطالب المرحلة التي وصل إليها فريقه على مسار المشروع، وما المطلوب منه بعدها.' },
        en: { h: 'Where my project stands', b: 'The student sees which step the team has reached on the project path, and what comes next.' },
      },
      {
        shot: 'sup-project',
        ar: { h: 'المراحل والتسليمات', b: 'لكل مشروع صفحة واحدة تعرض نسبة الإنجاز، وخطة المراحل بمواعيدها، والملفات المسلّمة في كل مرحلة.' },
        en: { h: 'Milestones and submissions', b: 'One screen per project shows how far along it is, the milestone plan with its deadlines, and the files submitted at each step.' },
      },
      {
        shot: 'sup-discussion',
        ar: { h: 'النقاش في مكانه', b: 'تصل الرسائل بين الفريق والمشرف وتُرسل دون إعادة تحميل الصفحة، فلا حاجة إلى مجموعات واتساب وسلاسل البريد.' },
        en: { h: 'The conversation in one place', b: 'Messages between the team and the supervisor send and arrive without a reload, so there’s no need for WhatsApp groups and email threads.' },
      },
      {
        shot: 'defenses',
        ar: { h: 'المناقشات', b: 'يقترح المخطِّط لكل مشروع مكتمل موعداً وقاعة وممتحناً، ويمكنه أن يجدول القائمة كلها بنقرة واحدة.' },
        en: { h: 'Defenses', b: 'For every completed project the planner suggests a slot, a room and an examiner. It can also schedule the whole list in one click.' },
      },
      {
        shot: 'stu-grade',
        ar: { h: 'الدرجة', b: 'الدرجة هي معدّل اللجنة، وتُقفل بعد رصدها. ثم يرى الطالب لحظة تخرّجه.' },
        en: { h: 'The grade', b: 'The grade is the committee’s average and locks once it’s recorded. Then the student gets their graduation moment.' },
      },
    ],
    ar: {
      hook: 'نظام للجامعات يدير مشروع التخرّج من أول فكرة حتى الدرجة النهائية.',
      story: {
        h: 'المشروع في واتساب، والدرجة في إكسل',
        p: 'تُدار مشاريع التخرّج عادةً بالرسائل والجداول، فيضيع الوقت في البحث عن آخر نسخة وآخر موعد. جمعت كل ذلك في نظام واحد للطالب والمشرف والقسم.',
        rows: [
          ['لا أحد يعرف أي مجموعة بلا مشرف، أو أي مشروع متأخّر.', 'لكل مشروع صفحة فيها فريقه ومشرفه ومراحله وما تأخّر منها.'],
          ['عشرات المناقشات تُرتَّب باليد حسب القاعات واللجان.', 'تُجدول المناقشات من النظام، ومحضر المناقشة جاهز للطباعة.'],
          ['تتغيّر الدرجة ولا يُعرف من غيّرها.', 'تُقفل الدرجة بعد اعتمادها، ولا تُفتح إلا بسبب مكتوب يُحفظ في السجلّ.'],
        ],
      },
      delivered: [
        'تجربة حيّة بلا حساب: «جرّب كطالب أو مشرف أو مسؤول». والبيانات تعود كما كانت كل ليلة.',
        '481 اختباراً آلياً للأدوار والصلاحيات والمناقشات.',
        'بالعربية والإنجليزية، والعربية أولاً من اليمين إلى اليسار.',
        'استيراد الطلبة من إكسل وتصديرهم، ومحضر مناقشة جاهز للطباعة.',
      ],
    },
    en: {
      hook: 'Runs university graduation projects, from the first idea to the final grade.',
      story: {
        h: 'The project is in WhatsApp. The grade is in Excel.',
        p: 'Graduation projects are usually run on messages and spreadsheets, and people lose time looking for the latest version and the next date. I put it all in one system for the student, the supervisor and the department.',
        rows: [
          ['Nobody knows which group has no supervisor or which project is late.', 'Every project has a page with its team, supervisor, milestones and what’s late.'],
          ['Dozens of defenses arranged by hand around rooms and committees.', 'Defenses are scheduled in the system, and the minutes are ready to print.'],
          ['A grade changes and nobody knows who changed it.', 'A grade is locked once approved. Opening it again needs a written reason, which is kept in the log.'],
        ],
      },
      delivered: [
        'A live demo with no account. You can try it as a student, supervisor or admin, and the data resets every night.',
        '481 automated tests covering roles, permissions and defenses.',
        'Arabic and English, with Arabic first and right to left.',
        'Student import and export through Excel, and printable defense minutes.',
      ],
    },
  },

  lamma: {
    // README: 331 Pest (`pest --list-tests` agrees) and 53 Playwright
    tests: 384,
    journey: [
      {
        shot: 'orphans',
        ar: { h: 'تعرّف على الأطفال', b: 'أطفال زارهم مشرفون في بيوتهم. يمكنك تصفيتهم حسب البرنامج والعمر والدولة، أو عرض الحالات العاجلة.' },
        en: { h: 'Meet the children', b: 'Children whom supervisors have visited at home. You can filter by programme, age and country, or show the urgent cases.' },
      },
      {
        shot: 'orphan',
        ar: { h: 'ملف الطفل', b: 'لكل طفل اسم وقصّة وملف موثّق، فتعرف لمن تذهب كفالتك.' },
        en: { h: 'The child’s file', b: 'Each child has a name, a story and a verified file, so you know who you’re sponsoring.' },
      },
      {
        shot: 'checkout',
        ar: { h: 'اختر مبلغ الكفالة', b: 'يغطّي الكافل المبلغ كاملاً أو جزءاً منه، ويدفع شهرياً أو كل ثلاثة أشهر أو سنوياً. وقبل الدفع يرى أن المنصة لا تأخذ أي رسوم.' },
        en: { h: 'Choose your amount', b: 'The sponsor covers all of the amount or part of it, and pays monthly, quarterly or yearly. Before paying, they can see the platform takes no fee.' },
      },
      {
        shot: 'portal',
        ar: { h: 'بوابة الكافل', b: 'يرى الكافل أطفاله ومدفوعاته، وآخر تقرير ميداني يبيّن كيف توزّع الإنفاق على التعليم والصحة والغذاء.' },
        en: { h: 'The sponsor portal', b: 'Sponsors see their children and payments, and the latest field report showing how spending split across education, health and food.' },
      },
      {
        shot: 'transparency',
        ar: { h: 'الشفافية للجميع', b: 'أرقام الإنفاق تُحسب من الدفعات والصرف الفعلي في قاعدة البيانات. لا أحد يكتبها في الصفحة بيده.' },
        en: { h: 'Transparency for everyone', b: 'The spending figures are calculated from real payments and disbursements in the database. Nobody types them into the page.' },
      },
      {
        shot: 'adm-disburse',
        ar: { h: 'شخصان على كل صرف', b: 'من يسجّل عملية صرف في لوحة الإدارة لا يستطيع أن يعتمدها بنفسه.' },
        en: { h: 'Two people on every payout', b: 'The person who records a disbursement in the admin panel can’t approve it.' },
      },
    ],
    ar: {
      hook: 'موقع تكفل منه طفلاً يتيماً تعرف اسمه، وترى أين صُرف مالك.',
      story: {
        h: 'تبرّعت. أين ذهب المال؟',
        p: 'حين تتبرّع على الإنترنت، نادراً ما تعرف كم وصل من مالك. في لمّة تكفل طفلاً يعيش مع أسرته عبر جمعية محلية موثّقة، وتتابع ما صُرف بنداً بنداً.',
        rows: [
          ['نسبة مكتوبة على الصفحة، ولا أحد يستطيع التأكّد منها.', 'كل رقم منشور يُحسب من عمليات الصرف المسجّلة نفسها.'],
          ['لا يعرف المتبرّع لمن ذهب ماله.', 'يختار الكافل طفلاً باسمه، وتصله عنه تقارير ميدانية.'],
          ['ضغطة «ادفع» مرّتين قد تخصم المبلغ مرّتين.', 'لكل دفعة رقم لا يتكرّر، فيُخصم المبلغ مرّة واحدة.'],
        ],
      },
      delivered: [
        'موقع حيّ بحسابات تجريبية لأربعة أدوار. الدفع فيه تجريبي، فلا يتحرّك أي مال.',
        'العربية أولاً، والإنجليزية كاملة.',
        '331 اختباراً آلياً للخادم، و53 تجري في المتصفّح كما يستعمله الزائر.',
        'لوحة إدارة من 23 شاشة، يرى فيها كل دور ما يخصّه فقط.',
      ],
    },
    en: {
      hook: 'Sponsor an orphan you know by name, and see where your money was spent.',
      story: {
        h: 'You donated. Where did the money go?',
        p: 'When you donate online, you rarely find out how much of it arrived. With Lamma you sponsor a child who lives with their family, through a verified local association, and you follow what was spent, item by item.',
        rows: [
          ['A percentage typed on the page that nobody can check.', 'Every published figure is worked out from the recorded payouts themselves.'],
          ['The donor never learns who got the money.', 'The sponsor chooses a child by name and gets field reports about them.'],
          ['Tapping Pay twice can charge you twice.', 'Each payment has its own number that can’t repeat, so you’re charged once.'],
        ],
      },
      delivered: [
        'A live site with demo accounts for four roles. Payments go through a demo gateway, so no money moves.',
        'Arabic first, with full English.',
        '331 automated tests for the server, and 53 that run in the browser the way a visitor would.',
        'A 23-screen admin console where each role sees only its own part.',
      ],
    },
  },

  baydar: {
    // it()/test() definitions: backend/tests 1,008 (Pest), frontend/tests 346
    // (Vitest), frontend/e2e 73 (Playwright). Data sets and it.each run more.
    tests: 1427,
    journey: [
      {
        shot: 'landing',
        ar: { h: 'الصفحة العامة', b: 'تأخذ الصفحة طلباً حقيقياً بمئتي ريال، وتطرح منه التكاليف واحدة بعد الأخرى وأنت تنزل: البضاعة ورسوم تمارا وعمولة سلة والشحن والإيجار. ويبقى 30.90 ريالاً ربحاً.' },
        en: { h: 'The public page', b: 'The page takes a real 200-riyal order and removes the costs one by one as you scroll: the goods, Tamara’s fee, Salla’s commission, shipping and rent. What’s left is 30.90 riyals of profit.' },
      },
      {
        shot: 'dashboard',
        ar: { h: 'صافي الربح أولاً', b: 'أول رقم في اللوحة هو الربح بعد كل المصاريف، وليس المبيعات، وبجانبه الفترة السابقة. وتحته ما يستحق الانتباه هذا الأسبوع.' },
        en: { h: 'Net profit first', b: 'The first figure on the dashboard is profit after every expense, not sales. Beside it is the previous period, and below it what needs attention this week.' },
      },
      {
        shot: 'order',
        ar: { h: 'طلب واحد بكل تكاليفه', b: 'بنود الطلب بأسعار يوم البيع، ومعها رسوم الدفع والعمولة والشحن، ثم ربحه بعد تكاليف البيع. وفاتورة شركة الشحن الحقيقية تُصحَّح في مكانها.' },
        en: { h: 'One order and all its costs', b: 'The lines at the prices they sold for, plus the payment fee, commission and shipping, then the profit after selling costs. The carrier’s real bill is corrected in place.' },
      },
      {
        shot: 'cash',
        ar: { h: 'النقد لثلاثة عشر أسبوعاً', b: 'ما يدخل وما يخرج كل أسبوع، محسوباً من الطلبات والمصاريف. وتظهر أدنى نقطة يصلها الرصيد، والأسبوع الذي ينزل فيه تحت حدّ الأمان.' },
        en: { h: 'Cash for the next thirteen weeks', b: 'Money in and out each week, worked out from orders and expenses. You see the lowest point the balance reaches and the week it drops below the safety line.' },
      },
      {
        shot: 'staff-dash',
        ar: { h: 'الشاشة نفسها للموظف', b: 'يرى الموظف الطلبات والإيراد فقط. التكلفة والربح والمصاريف لا تظهر له، لأن الخادم لا يرسلها إليه أصلاً.' },
        en: { h: 'The same screen, for staff', b: 'Staff see orders and revenue. Cost, profit and expenses don’t appear, because the server never sends them in the first place.' },
      },
      {
        shot: 'alnoor',
        ar: { h: 'شركة ثانية على النسخة نفسها', b: 'شركة كويتية تعمل بالدينار الكويتي وبتوقيتها. لا ترى شيئاً من بيانات الشركة الأولى، والأولى لا ترى شيئاً من بياناتها.' },
        en: { h: 'A second company, same installation', b: 'A Kuwaiti company working in Kuwaiti dinars and its own time zone. It sees nothing of the first company’s data, and the first sees nothing of its data.' },
      },
    ],
    ar: {
      hook: 'برنامج للتجّار يحسب كم ربحت فعلاً، بعد رسوم الدفع والشحن والعمولة والإيجار.',
      story: {
        h: 'بعت كثيراً، لكن كم بقي لك؟',
        p: 'متجرك يعرض لك المبيعات فقط. رسوم الدفع والشحن والعمولة تُخصم من الطلبات، والإيجار والرواتب لا تظهر في المتجر أصلاً. بيدر يطرحها كلها ويعطيك الربح الصافي.',
        rows: [
          ['المبيعات تبدو ممتازة، والربح غير معروف.', 'تُطرح تكاليف كل طلب ومصاريف الشهر، ويظهر صافي الربح في أول شاشة.'],
          ['لا تعرف كم سيكون في الحساب بعد شهرين.', 'ترى المبلغ المتوقّع في حسابك للأسابيع الثلاثة عشر القادمة.'],
          ['المتجر في مكان، والمحلّ في دفتر، وطلبات السوشيال في جدول.', 'الطلبات كلها في مكان واحد، من سلة وزد وشوبيفاي وووكومرس أو من ملف Excel.'],
        ],
      },
      delivered: [
        'نسخة حيّة بحسابات تجريبية لأربعة أدوار وشركة ثانية، وتعود كما كانت كل ليلة. ومعها صفحة عامة وصفحة أسعار.',
        'ربط مع سلة وزد وشوبيفاي وووكومرس، واستيراد من Excel، وAPI عام.',
        '1,008 اختبارات آلية للخادم و346 للواجهة و73 في المتصفّح، تعمل مع كل تعديل.',
        'عشرة أنواع من التنبيهات، وسجلّ نشاط يحفظ من غيّر ماذا.',
      ],
    },
    en: {
      hook: 'Shows online merchants what they really earned, after payment fees, shipping, commission and rent.',
      story: {
        h: 'You sold a lot. How much is left?',
        p: 'Your store only shows you sales. Payment fees, shipping and commission come off the orders, and rent and salaries don’t appear in the store at all. Baydar takes all of them off and gives you the net profit.',
        rows: [
          ['Sales look great and nobody knows the profit.', 'Each order’s costs and the month’s expenses are taken off, and net profit is on the first screen.'],
          ['You can’t tell what will be in the account in two months.', 'You see the expected balance for the next thirteen weeks.'],
          ['The store is in one place, the shop in a notebook, social orders in a spreadsheet.', 'All orders are in one place, from Salla, Zid, Shopify and WooCommerce or from an Excel file.'],
        ],
      },
      delivered: [
        'A live copy with demo accounts for four roles and a second company, reset every night. There’s also a public page and a pricing page.',
        'Connections to Salla, Zid, Shopify and WooCommerce, plus Excel import and a public API.',
        '1,008 automated tests for the server, 346 for the interface and 73 in the browser, run on every change.',
        'Ten kinds of alert, and an activity log of who changed what.',
      ],
    },
  },
};
