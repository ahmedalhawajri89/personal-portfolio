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
        ar: { h: 'هل تتّسع، ولماذا', b: 'صفحة القطعة تقول هل تتّسع ولماذا، ومعها رسم بالمقياس بجانب شخص طوله ١٧٥ سم، فيرى الزبون حجمها الحقيقي.' },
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
      hook: 'قبل أن يدفع الزبون، تخبره كل قطعة هل تتّسع لغرفته وهل تمرّ من بابه.',
      who: [
        'الزبون الذي يؤثّث بيته في السعودية ويريد أن يعرف قبل الدفع هل تتّسع القطعة وهل تصل إلى مكانها.',
        'صاحب المتجر وفريقه: يضيفون القطع بأبعادها الحقيقية، ويحدّدون مدن التوصيل وسياسة الإرجاع، ويديرون الطلبات من لوحة واحدة.',
        'من يوصّل الطلب: يجد طريق القطعة إلى البيت مكتوباً على الطلب.',
      ],
      problem: 'شراء الأثاث على الإنترنت يفشل أكثر من غيره. الرقم بالسنتيمتر لا يقول للزبون شيئاً عن غرفته، فتصل القطعة ثم لا تدخل من الباب.',
      does: 'يحفظ الزبون غرفته والطريق إليها مرّة واحدة، فتُقاس كل قطعة على بيته هو. والمتجر مهيّأ للسوق السعودي، بالريال والضريبة وفاتورة ZATCA.',
      delivered: [
        'متجر حيّ، ولوحة إدارة يمكن دخولها بحساب تجريبي يرى كل شيء ولا يغيّر شيئاً.',
        'بالعربية والإنجليزية. لكل صفحة رابطان، والعربية هي الافتراضية.',
        '٥١٠ اختبارات آلية تعمل مع كل رفع للكود، ولا يُنشر الموقع إلا بعد نجاحها.',
        'فاتورة ZATCA بمرحلتها الأولى (رمز QR). المرحلة الثانية لم تُنجز بعد، وهذا مذكور بوضوح.',
      ],
      context: 'في متاجر الأثاث على الإنترنت يرى الزبون صورة على خلفية بيضاء، ورقماً بالسنتيمتر لا يعرف ماذا يعني لغرفته. يطلب الكنبة، فتصل ولا تدخل من الباب، أو تعلق في المصعد أو عند منعطف الدرج.',
      pains: [
        { h: 'الرقم وحده لا يكفي', b: 'لا أحد يتخيّل ٢٤٠ سم داخل غرفته.' },
        { h: 'الغرفة ليست كل شيء', b: 'قد تتّسع القطعة للغرفة ولا تصل إليها، فالباب والمصعد والدرج لها حساب أيضاً.' },
        { h: 'وعود قبل الحساب', b: 'متاجر تعد برسوم التوصيل وموعده وبفاتورة ضريبية قبل أن تعرفها.' },
      ],
    },
    en: {
      hook: 'Before they pay, every piece tells the buyer whether it fits the room and gets through the door.',
      who: [
        'The shopper furnishing a home in Saudi Arabia who wants to know, before paying, whether a piece fits and whether it can get there.',
        'The shop owner and team: they add pieces with their real dimensions, set delivery cities and returns, and run orders from one panel.',
        'Whoever delivers: they find the way into the home written on the order.',
      ],
      problem: 'Furniture is where online shopping goes wrong most often. A size in centimetres tells the buyer nothing about their room, so the piece arrives and won’t go through the door.',
      does: 'The customer saves the room and the way in once, and every piece is checked against that home. The shop is set up for Saudi Arabia, with riyals, VAT and a ZATCA invoice.',
      delivered: [
        'A live shop. The admin panel is open through a demo account that can see everything but can’t save anything.',
        'Arabic and English. Every page has two addresses, and Arabic is the default.',
        '510 automated tests run on every push, and the site only deploys once they pass.',
        'The phase-one ZATCA invoice (QR code). Phase two isn’t done yet, and that’s stated clearly.',
      ],
      context: 'In an online furniture store the buyer sees a photo on a white background and a size in centimetres that means nothing for their room. They order the sofa, it arrives, and it won’t go through the door, or it gets stuck in the lift or at the turn of the stairs.',
      pains: [
        { h: 'A number isn’t enough', b: 'Nobody can picture 240 cm in their own room.' },
        { h: 'The room isn’t everything', b: 'A piece can fit the room and still not get into it. The door, the lift and the stairs count too.' },
        { h: 'Promises made too early', b: 'Shops promise a fee, a delivery day and a tax invoice before they know them.' },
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
        ar: { h: 'مساعد الحضور', b: 'يذكّر العميل بموعده، فيردّ ١ للتأكيد أو ٢ للإلغاء أو ٣ للتأجيل. وإذا أُلغي موعد، يُعرض على قائمة الانتظار.' },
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
      hook: 'يحجز العميل من جواله دون حساب، ومساعد الحضور يتابع الموعد حتى لا يبقى فارغاً.',
      who: [
        'صاحب المنشأة: عيادة أو صالون أو مركز تدريب أو خدمة منزلية أو مطعم أو ملعب.',
        'فريق الاستقبال: ينقل المواعيد بالسحب، ويضيف الحجوزات، ويردّ على الرسائل التي لم يفهمها مساعد الحضور.',
        'العميل: يحجز برقم جواله دون حساب، ويستطيع تعديل موعده أو إلغاءه لاحقاً.',
      ],
      problem: 'ما يكلّف المنشأة فعلاً هو الغياب. يُحجز الموعد، ثم يبقى فارغاً لأن العميل لم يأتِ.',
      does: 'لكل منشأة صفحة حجز خاصة بها، ولوحة يُدار منها اليوم كله. ومساعد الحضور يذكّر العميل ويطلب تأكيده، وإذا أُلغي موعد أعطاه لمن ينتظر.',
      delivered: [
        'تجربة حيّة دون تسجيل، وزرّ واحد يدخلك لوحة التحكم بحساب تجريبي.',
        '٢١٧ اختبار PHPUnit على قاعدة MySQL حقيقية، و١٩٧ اختبار Vitest، وجولة Playwright تمرّ على كل شاشة.',
        'ستة قطاعات جاهزة. وحجب أوقات الصلاة في عشرين مدينة، وساعات رمضان بتقويم أم القرى.',
        'باقات مجانية وأساسية واحترافية، مع تجربة ١٤ يوماً.',
      ],
      context: 'ما تخسره العيادة أو الصالون فعلاً هو الموعد الذي يُحجز ثم يبقى فارغاً لأن العميل لم يأتِ. والعميل لا يريد أن ينشئ حساباً ليحجز موعداً واحداً. ويوم العمل في المنطقة له قواعده الخاصة: دوام يمتدّ بعد منتصف الليل، وساعات رمضان، وأوقات الصلاة.',
      pains: [
        { h: 'وقت مدفوع يضيع', b: 'الغياب يترك الموعد فارغاً، ولا شيء يعوّضه.' },
        { h: 'حجزان للوقت نفسه', b: 'حين يؤكّد شخصان الموعد نفسه في اللحظة نفسها.' },
        { h: 'أدوات لا تعرف المنطقة', b: 'لا تعرف الدوام بعد منتصف الليل، ولا رمضان، ولا أوقات الصلاة.' },
      ],
    },
    en: {
      hook: 'Customers book from their phone without an account, and an appointment guard keeps booked times from sitting empty.',
      who: [
        'The business: a clinic, salon, training centre, home service, restaurant or court.',
        'The front desk: they drag bookings to new times, add bookings, and answer the replies the guard couldn’t understand.',
        'The customer: books with a phone number and no account, and can move or cancel later.',
      ],
      problem: 'What really costs a business is the no-show. The time is booked, then it sits empty because the customer didn’t come.',
      does: 'Each business gets its own booking page and a console to run the whole day from. The appointment guard reminds customers and asks them to confirm. When someone cancels, it gives the slot to whoever is waiting.',
      delivered: [
        'A live demo with no sign-up, and one button that takes you into the console on a demo account.',
        '217 PHPUnit tests on a real MySQL database, 197 Vitest tests, and a Playwright run through every screen.',
        'Six ready-made sectors. Prayer pauses for 20 cities, and Ramadan hours dated by Umm al-Qura.',
        'Free, Basic and Pro plans, with a 14-day trial.',
      ],
      context: 'What a clinic or salon actually loses is the booked time that sits empty when the customer doesn’t show. Customers don’t want to make an account to book one appointment. And a working day in the region has its own rules: hours past midnight, Ramadan hours, prayer times.',
      pains: [
        { h: 'Paid time lost', b: 'A no-show leaves the slot empty, and nothing makes up for it.' },
        { h: 'Two bookings, one time', b: 'When two people confirm the same slot in the same second.' },
        { h: 'Tools that don’t know the region', b: 'They can’t handle hours past midnight, Ramadan or prayer times.' },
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
      hook: 'مشروع التخرّج من الفكرة حتى الدرجة، في مكان واحد للطالب والمشرف والقسم.',
      who: [
        'الطالب وفريقه: يقترحون المشروع، ويتابعون مراحله، ويرفعون ملفاتهم، ويرون موعد المناقشة ثم الدرجة.',
        'المشرف: يقبل طلبات الإشراف، ويضع خطة المراحل، ويراجع التسليمات، ويشارك في لجان المناقشة.',
        'إدارة القسم: تنظّم الفصل، وتستورد الطلبة من إكسل، وتجدول المناقشات، وتراجع سجلّ التدقيق.',
      ],
      problem: 'المعلومات موزّعة بين إكسل وواتساب والبريد. لذلك لا أحد يعرف بسرعة أي المجموعات بلا مشرف، أو أي المراحل تأخّرت، أو من غيّر الدرجة.',
      does: 'منصة واحدة فيها ثلاث مساحات منفصلة، بالعربية والإنجليزية. يمرّ فيها المشروع من الاقتراح إلى المراحل والتسليمات، ثم المناقشة والدرجة.',
      delivered: [
        'تجربة حيّة بلا حساب: «جرّب كطالب أو مشرف أو مسؤول». والبيانات تعود كما كانت كل ليلة.',
        '٤٨١ اختباراً آلياً في ٦٥ ملفاً.',
        'بالعربية والإنجليزية، والعربية أولاً من اليمين إلى اليسار.',
        'استيراد الطلبة من إكسل وتصديرهم، ومحضر مناقشة جاهز للطباعة.',
      ],
      context: 'تُدار مشاريع التخرّج عادةً بجداول إكسل ومجموعات واتساب وسلاسل بريد. ولا أحد يعرف بسرعة أي المجموعات بلا مشرف، أو أي المراحل تأخّرت. ولا أين آخر نسخة من الفصل، ولا من غيّر الدرجة ومتى.',
      pains: [
        { h: 'لا مكان واحد للمعلومة', b: 'المعلومة موزّعة على أماكن كثيرة.' },
        { h: 'جدولة على الورق', b: 'عشرات المناقشات تُرتَّب يدوياً حسب القاعات واللجان.' },
        { h: 'درجة بلا سجلّ', b: 'كل تغيير في الدرجة يحتاج أثراً واضحاً، حتى لا تُعدَّل بصمت.' },
      ],
    },
    en: {
      hook: 'A graduation project from first idea to final grade, in one place for the student, the supervisor and the department.',
      who: [
        'The student and team: they propose the project, follow its milestones, upload files, and see the defense date and then the grade.',
        'The supervisor: accepts supervision requests, sets the milestone plan, reviews submissions and sits on defense committees.',
        'The department: runs the term, imports students from Excel, schedules defenses and reviews the audit log.',
      ],
      problem: 'The information sits in spreadsheets, WhatsApp and email. So nobody can quickly say which groups have no supervisor, which milestones are late, or who changed a grade.',
      does: 'One platform with three separate spaces, in Arabic and English. A project moves through it from proposal to milestones and submissions, then the defense and the grade.',
      delivered: [
        'A live demo with no account. You can try it as a student, supervisor or admin, and the data resets every night.',
        '481 automated tests across 65 files.',
        'Arabic and English, with Arabic first and right to left.',
        'Student import and export through Excel, and printable defense minutes.',
      ],
      context: 'Graduation projects are usually run on spreadsheets, WhatsApp groups and email threads. Nobody can quickly say which groups have no supervisor or which milestones are late. Nobody knows where the latest version of a chapter is, or who changed a grade and when.',
      pains: [
        { h: 'No one place to look', b: 'The information is spread across many places.' },
        { h: 'Scheduling on paper', b: 'Dozens of defenses fitted around rooms and committees by hand.' },
        { h: 'A grade with no record', b: 'Every change to a grade needs a clear trail, so it can’t be edited quietly.' },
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
      hook: 'اكفل طفلاً تعرف اسمه ويعيش مع أسرته، وتابع أين ذهب مالك.',
      who: [
        'الكافل: يختار طفلاً باسمه، ويدفع بانتظام، ويتابع تقاريره وأين ذهب ماله.',
        'الزائر: يتصفّح الأطفال والبرامج ويقرأ صفحة الشفافية قبل أن يقرّر.',
        'فريق الجمعية: مدير يرى كل شيء، ومحاسب يدير التحويلات، ومشرف ميداني يرى أسر بلده فقط.',
      ],
      problem: 'معظم مواقع التبرّع تطلب ثقتك. تتبرّع لجهة لا تعرفها، ولا ترى ما وصل منه وما صُرف.',
      does: 'تكفل طفلاً معروفاً عبر جمعية محلية موثّقة، وتصلك عنه تقارير ميدانية. وكل رقم منشور على الموقع محسوب من قاعدة البيانات.',
      delivered: [
        'موقع حيّ بحسابات تجريبية لأربعة أدوار. الدفع فيه تجريبي، فلا يتحرّك أي مال.',
        'العربية أولاً والإنجليزية كاملة. وأكثر من ألف نصّ مترجم يتحقّق منها اختبار.',
        '٣٣١ اختبار Pest و٥٣ اختبار متصفّح Playwright.',
        'لوحة إدارة من ٢٣ شاشة، يرى فيها كل دور ما يخصّه فقط.',
      ],
      context: 'معظم مواقع التبرّع تطلب ثقتك. تتبرّع لجهة لا تعرفها، ولا تعرف ما وصل وما اقتُطع وما صُرف. في لمّة لا تحتاج إلى هذه الثقة. تكفل طفلاً يعيش مع أسرته عبر جمعية محلية موثّقة، وترى أين ذهب مالك بنداً بنداً.',
      pains: [
        { h: 'أرقام تسويقية', b: 'نسبة مكتوبة في الصفحة لا يستطيع أحد التحقّق منها.' },
        { h: 'لمن ذهب المال؟', b: 'لا يعرف المتبرّع لمن ذهب ماله.' },
        { h: 'خصم مكرّر', b: 'ضغطة «ادفع» مرّتين، أو إشعار يُرسل مرّة ثانية، قد يخصم المبلغ مرّتين.' },
      ],
    },
    en: {
      hook: 'Sponsor a child you know by name, who lives with their family, and see where your money went.',
      who: [
        'The sponsor: chooses a child by name, pays regularly, and follows the reports and where the money went.',
        'The visitor: browses children and programmes and reads the transparency page before deciding.',
        'The association’s staff: an administrator who sees everything, an accountant who runs transfers, and a field supervisor who sees only their own country’s families.',
      ],
      problem: 'Most donation sites just ask for your trust. You give to a cause you don’t know and never see what arrived or what was spent.',
      does: 'You sponsor a named child through a verified local association, and field reports come to you. Every figure published on the site is calculated from the database.',
      delivered: [
        'A live site with demo accounts for four roles. Payments go through a demo gateway, so no money moves.',
        'Arabic first and full English. Over a thousand translated strings, checked by a test.',
        '331 Pest tests and 53 Playwright browser tests.',
        'A 23-screen admin console where each role sees only its own part.',
      ],
      context: 'Most donation sites ask for your trust. You give to a cause you don’t know, and you never find out what arrived, what was deducted and what was spent. With Lamma you don’t need that trust. You sponsor a child who lives with their family, through a verified local association, and you can see where your money went, item by item.',
      pains: [
        { h: 'Marketing figures', b: 'A percentage typed into the page that nobody can check.' },
        { h: 'Where did it go?', b: 'The donor never learns where the money went.' },
        { h: 'Double charges', b: 'Tapping Pay twice, or a webhook sent a second time, can charge twice.' },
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
        ar: { h: 'الصفحة العامة', b: 'تأخذ الصفحة طلباً حقيقياً بمئتي ريال وتفكّكه وأنت تنزل فيها. البضاعة ورسوم تمارا وعمولة سلة والشحن والإيجار تتطاير مثل القش، ويبقى منه ٣٠٫٩٠ ريالاً ربحاً.' },
        en: { h: 'The public page', b: 'The page takes a real 200-riyal order and breaks it apart as you scroll. The goods, Tamara’s fee, Salla’s commission, shipping and rent blow away like chaff, and 30.90 riyals of profit is left.' },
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
      hook: 'متجرك يعرض لك كم بعت. بيدر يحسب لك هل ربحت فعلاً، وكم سيكون معك من النقد، ومتى ينفد منتجك.',
      who: [
        'المالك: يرى كل شيء، ويضبط إعدادات الشركة ومتاجرها ومستخدميها.',
        'المدير: يدير الطلبات والمخزون والمصاريف، ويقرأ التحليل.',
        'المحلّل: يقرأ الأرقام والتكلفة والهامش ويصدّرها، دون أن يغيّر شيئاً.',
        'الموظف: يسجّل الطلبات والزبائن ويستلم الدفعات، ولا يرى التكلفة ولا الربح.',
      ],
      problem: 'لوحة المتجر تعرض المبيعات، أما الربح فتأكله رسوم الدفع والعمولة والشحن والإيجار. فيظنّ التاجر أنه يربح، وقد لا يكون كذلك.',
      does: 'يجمع الطلبات من كل قنوات البيع في المتجر، ويطرح منها كل تكلفة. ثم يتوقّع النقد والمخزون، ويشرح الأرقام بالعربية.',
      delivered: [
        'نسخة حيّة بحسابات تجريبية لأربعة أدوار وشركة ثانية، وتعود كما كانت كل ليلة. ومعها صفحة عامة وصفحة أسعار.',
        'ربط مع سلة وزد وشوبيفاي وووكومرس، واستيراد من Excel، وAPI عام.',
        '١٬٠٠٨ اختبارات Pest و٣٤٦ اختبار Vitest و٧٣ اختبار متصفّح Playwright، وPHPStan بالمستوى السادس في كل دفعة.',
        '٤٥ قراراً معمارياً مكتوبة مع أسبابها، وعشر قواعد للتنبيهات، وسجلّ نشاط يحفظ من غيّر ماذا.',
      ],
      context: 'منصّات التجارة الإلكترونية في الخليج تعرض للتاجر مبيعاته فقط. رسوم تابي وتمارا أعلى بكثير من رسوم البطاقة، والشحن المجاني يدفعه التاجر. والعمولة تُقتطع قبل التحويل. أما الإيجار والرواتب فلا تظهر في المتجر أصلاً. لذلك قد لا يبقى من طلب بمئتي ريال إلا ثلاثون، والتاجر لا يعرف.',
      pains: [
        { h: 'ربح أكبر من حقيقته', b: 'لوحة المتجر لا تطرح رسوم الدفع ولا الشحن ولا العمولة ولا مصاريف الشهر.' },
        { h: 'نقد لا يُرى', b: 'لا أحد يعرف كم سيكون في الحساب بعد شهرين، ولا متى تضيق السيولة.' },
        { h: 'قنوات متفرّقة', b: 'متجر هنا، والمحلّ في دفتر، والسوشيال في جدول، ولا شيء يجمعها في رقم واحد.' },
      ],
    },
    en: {
      hook: 'Your store shows you what you sold. Baydar works out whether you actually made money, how much cash you’ll have, and when a product will run out.',
      who: [
        'The owner: sees everything, and sets up the company, its stores and its users.',
        'The manager: runs orders, stock and expenses, and reads the analysis.',
        'The analyst: reads the figures, costs and margins and exports them, but can’t change anything.',
        'Staff: record orders and customers and take payments, without seeing cost or profit.',
      ],
      problem: 'The store’s dashboard shows sales. Profit gets eaten by payment fees, commission, shipping and rent, so a merchant can think they’re making money when they might not be.',
      does: 'It pulls in orders from every channel the store sells through and takes every cost off them. Then it forecasts cash and stock and explains the figures in Arabic.',
      delivered: [
        'A live copy with demo accounts for four roles and a second company, reset every night. There’s also a public page and a pricing page.',
        'Connections to Salla, Zid, Shopify and WooCommerce, plus Excel import and a public API.',
        '1,008 Pest tests, 346 Vitest tests and 73 Playwright browser tests, with PHPStan at level 6 on every push.',
        '45 architecture decisions written down with their reasons, ten insight rules, and an activity log of who changed what.',
      ],
      context: 'Gulf e-commerce platforms show a merchant their sales and stop there. Tabby and Tamara cost far more than a card, and the merchant pays for free shipping. Commission comes off before the payout. Rent and salaries don’t appear in the store at all. So a 200-riyal order can leave thirty, and the merchant has no idea.',
      pains: [
        { h: 'Profit that looks bigger', b: 'The store’s dashboard doesn’t take off payment fees, shipping, commission or the month’s expenses.' },
        { h: 'Cash you can’t see', b: 'Nobody knows what will be in the account in two months, or when money gets tight.' },
        { h: 'Scattered channels', b: 'A store here, the shop in a ledger, social media in a spreadsheet, and nothing that adds them up into one figure.' },
      ],
    },
  },
};
