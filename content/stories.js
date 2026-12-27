// The case study behind each project: the idea, the problem it answers, how it
// was solved, and the decisions worth explaining. Keyed by project slug.
// Same rule as everywhere else in content/: every sentence is backed by the
// project's own README, design notes or source. Nothing is invented.

export const STORIES = {
  diwan: {
    ar: {
      idea: 'متجر أثاث عربي يجيب عن السؤالين اللذين يهمّان مشتري الأثاث فعلاً: هل تتّسع هذه القطعة لغرفتي؟ وهل تصل إليها أصلاً؟ يحفظ الزبون أبعاد غرفته والطريق إليها مرّة واحدة، وبعدها تخبره كل قطعة هل تناسب بيته هو. والمتجر حولها جاهز للسوق السعودي: الريال والضريبة وفاتورة ZATCA ومدن التوصيل والإرجاع.',
      problem: 'الأثاث هو الفئة التي يفشل فيها الشراء أونلاين أكثر من غيرها. المتاجر كلها تعرض صورة على خلفية بيضاء ورقماً بالسنتيمتر لا يعني شيئاً لأحد. فتصل القطعة وتملأ الغرفة، أو تتّسع لها لكنها تعلق في المصعد أو عند منعطف الدرج. والمشكلة الثانية أن المتجر يعد بأشياء لم يقرّرها أحد: رسوم التوصيل وموعده ومدّة الإرجاع وفاتورة «ضريبية».',
      solution: [
        { h: 'نظام الملاءمة', b: 'ثلاث قواعد تُحسب على غرفة الزبون نفسها: أن تتّسع القطعة لأطول جدار، وألّا تأخذ أكثر من 60% من الأرضية، وأن يكون أحد مقاساتها أقل من 80 سم لتمرّ من الباب. وإذا خالفت أكثر من قاعدة، يرى الزبون أهمّها.' },
        { h: 'طريق القطعة إلى بيتك', b: 'باب البيت، ثم المصعد أو الدرج ومنعطفه، ثم درج الفيلا الداخلي، والقطعة بالمقاس الذي تُحمل به. أضيق خطوة هي التي تحدّد النتيجة، ويظهر اسمها. والخطوة التي لم يقسها الزبون تظهر «لم يُفحص». وإذا كانت البلكونة هي الطريق الوحيد، يقول له المتجر إنه يحتاج رافعة. ويُحفظ الطريق مع الطلب لمن يوصّله.' },
        { h: 'الضريبة والتوصيل والإرجاع', b: 'الأسعار تشمل ضريبة 15%، وكل طلب يحفظ النسبة التي بيع بها. الفاتورة الضريبية المبسّطة برمز ZATCA تصدر فقط إذا وُجد رقم ضريبي، وبعد إتمام البيع. رسوم كل مدينة وأيام التوصيل ومدّة الإرجاع يحدّدها صاحب المتجر، وما لم يحدّده بعد تكتب الواجهة أنه يُتّفق عليه عند التواصل.' },
        { h: 'المخزون في قاعدة البيانات', b: 'عند الشراء يُقفل المنتج في قاعدة البيانات حتى يُكتب الطلب، فلا يحصل شخصان على آخر قطعة. وإذا كان في السلة منتج غير متوفّر، لا يُسجَّل الطلب. والإلغاء أو استلام الإرجاع يعيد المخزون مرّة واحدة فقط.' },
      ],
      extras: [
        { h: 'الإرجاع وما تكشفه أسبابه', b: 'يطلب الزبون الإرجاع ويذكر السبب خلال المدّة التي حدّدها المتجر. يوافق الفريق أو يرفض، ثم يستلم القطع ويعيدها إلى المخزون. وتعدّ لوحة التحكم الأسباب، فيعرف صاحب المتجر كم إرجاعاً كان بسبب المقاس.' },
        { h: 'حساب تجريبي للقراءة فقط', b: 'دور «مشاهد» يرى لوحة التحكم كاملة، لكن أي حفظ أو حذف يحاوله يُرفض برسالة، ولا يستطيع تعديل حسابه. لهذا بيانات دخوله مكتوبة على صفحة الدخول ليجرّبها أي شخص.' },
        { h: 'قواعد التصميم مكتوبة كاختبارات', b: 'الألوان كلها من ملف واحد، وكل صورة تمرّ عبر مكوّن واحد، ولا استعلامات داخل القوالب. هذه القواعد مكتوبة كاختبارات، فإذا خالفها تعديل يفشل الاختبار.' },
        { h: 'العربية أولاً، برابطين', b: 'لكل صفحة رابط بالعربية وآخر بالإنجليزية، والعربية هي الافتراضية. وتتعرّف محرّكات البحث على النسختين، والروابط القديمة تُحوَّل إلى الجديدة.' },
      ],
    },
    en: {
      idea: 'An Arabic-first furniture store that answers the two questions furniture buyers actually have: will this piece fit my room, and will it even get there? The customer saves the room and the way in once. After that, every piece tells them whether it works in their home. Around that is a shop set up for Saudi Arabia: riyals, VAT, a ZATCA invoice, delivery cities and returns.',
      problem: 'Furniture is where online shopping fails most often. Every store shows a photo on white and a measurement in centimetres that means nothing to anyone. So the piece arrives and swallows the room, or it fits the room but gets stuck in the lift or at the turn of the stairs. The second problem is that shops promise things nobody has decided: delivery fees, a delivery day, a return period, a “tax” invoice.',
      solution: [
        { h: 'The fit system', b: 'Three rules, worked out against the customer’s own room. The piece has to fit the longest wall, take up no more than 60% of the floor, and have one side under 80 cm so it clears a doorway. If it breaks more than one rule, the customer sees the worst one.' },
        { h: 'The way in', b: 'The front door, then the lift or the stairs and their turn, then a villa’s inner stairs, with the piece at the size it’s carried. The tightest step decides the result and is named. A step the customer didn’t measure shows as unchecked. If the balcony is the only way in, the shop says it needs a hoist. The route is saved with the order for whoever delivers it.' },
        { h: 'VAT, delivery and returns', b: 'Prices include 15% VAT, and each order keeps the rate it was sold at. The simplified tax invoice with its ZATCA QR code is issued only when there’s a VAT number, and only after the sale. The shop owner sets each city’s fee, the delivery days and the return period. Until they do, the storefront says these are agreed on contact.' },
        { h: 'Stock decided in the database', b: 'At checkout the product is locked in the database until the order is written, so two people can’t both get the last piece. If something in the cart is unavailable, the order isn’t placed. Cancelling, or receiving a return, puts stock back exactly once.' },
      ],
      extras: [
        { h: 'Returns, and what the reasons show', b: 'The customer asks for a return and gives a reason, within the shop’s return period. The team approves or declines, then takes the pieces back into stock. The panel counts the reasons, so the owner knows how many returns were about size.' },
        { h: 'A read-only demo account', b: 'A viewer role sees the whole panel, but any save or delete it tries is refused with a message, and it can’t change its own account. That’s why its login details are printed on the sign-in page for anyone to try.' },
        { h: 'Design rules written as tests', b: 'Every colour comes from one file, every photograph goes through one component, and templates hold no queries. These rules are written as tests, so a change that breaks one fails.' },
        { h: 'Arabic first, at two addresses', b: 'Every page has an Arabic and an English address, with Arabic as the default. Search engines are told about both versions, and the old addresses redirect.' },
      ],
    },
  },

  booking: {
    ar: {
      idea: 'منصة حجز مواعيد عربية للمنشآت الخدمية. لكل منشأة صفحة حجز باسمها، والعميل يحجز من جواله دون أن ينشئ حساباً، والمنشأة تدير يومها من لوحة تحكم واحدة. وأضفت فوقها مساعداً لمتابعة الحضور، لأن الموعد المحجوز الذي يبقى فارغاً هو ما يكلّف هذه المنشآت فعلاً.',
      problem: 'ما تخسره العيادة أو الصالون فعلاً هو العميل الذي يحجز ولا يحضر، أكثر من قلّة الحجوزات. وتحت ذلك ثلاث مشاكل تقع فيها أغلب أنظمة الحجز. الأولى: مشغّلان يؤكّدان الموعد نفسه في الثانية نفسها، والفحص قبل الكتابة لا يمنع أيّاً منهما. الثانية: صفحة الحجز تحسب الأوقات بساعة جهاز الزائر، فزائر في دبي يحجز عيادة في الرياض يختار العاشرة، فيصل الطلب على أنه التاسعة بتوقيت الرياض ويُرفض. الثالثة: صفحة «حجزي» كانت تفتح الحجز برقمه وآخر أربعة أرقام من الجوال، مع أن أرقام الحجوزات متسلسلة والجوال ليس سراً.',
      solution: [
        { h: 'موعد واحد لا يُحجز مرّتين', b: 'قبل أن يكتب الخادم الحجز، يقفل جدول المختص أو المكان ويتأكّد أن الوقت فارغ. فإذا وصل طلبان معاً، يُرفض الثاني دائماً. والموعد الذي ينتهي 10:00 لا يتعارض مع موعد يبدأ 10:00. ويثبت ذلك اختبار يفتح اتصالين متزامنين بقاعدة البيانات.' },
        { h: 'الأوقات بساعة المنشأة', b: 'لكل منشأة منطقتها الزمنية، وصفحة الحجز تعرض الأوقات بها. فإذا حجز زائر في دبي عند عيادة في الرياض، يرى الاثنان الوقت نفسه بتوقيت الرياض.' },
        { h: 'التحقق على الخادم', b: 'يُصدر الخادم رمز التحقق من الجوال ويفحصه بنفسه، مع حدّ لعدد المحاولات. ولفتح الحجز أو إلغائه أو تأجيله يلزم رابط سرّي خاص به، أو رقم الجوال كاملاً مع إثباته.' },
      ],
      extras: [
        { h: 'المساعد حين يحدث خطأ', b: 'قبل أن يلغي المساعد موعداً لم يردّ عليه أحد، يتأكّد من حالته مرّة أخيرة، ويتراجع إن كان العميل قد أكّده. وإذا حدث خطأ عند منشأة، يكمل عمله مع البقية. وإذا تأخّر النموذج اللغوي أكثر من ثماني ثوانٍ، يفهم المساعد الردّ من قوائم كلمات جاهزة.' },
        { h: 'السعر يحدده الخادم', b: 'يحسب الخادم السعر حسب المدة ووقت الذروة، ويتجاهل أي سعر يرسله المتصفح. فلا يستطيع أحد أن يغيّر السعر من جهازه.' },
        { h: 'لكل مشكلة وجدتها اختبار', b: 'راجعت المشروع كله. كل مشكلة مهمّة كتبت لها أولاً اختباراً يفشل، ثم أصلحتها حتى نجح، وبقي الاختبار في المشروع. اليوم فيه 217 اختباراً للخادم على قاعدة MySQL حقيقية، و197 للواجهة، وجولة آلية على كل شاشة.' },
      ],
    },
    en: {
      idea: 'An Arabic-first booking platform for service businesses. Each business gets its own booking page, customers book from their phone without an account, and the business runs its day from one console. On top of that I added an appointment guard, because a booked slot that ends up empty is what really costs these businesses.',
      problem: 'For a clinic or a salon, the real loss is the customer who books and doesn’t show up, more than a lack of bookings. Underneath that are three problems most booking systems have. Two operators confirm the same slot in the same second, and checking before writing stops neither of them. The booking page works out times on the visitor’s device clock, so a guest in Dubai booking a Riyadh clinic picks 10:00, the request goes out as 09:00 Riyadh time, and it’s refused. And the “my booking” page used to open a booking with its reference and the last four digits of a phone number, though references are sequential and phone numbers aren’t secret.',
      solution: [
        { h: 'One slot is never booked twice', b: 'Before it writes a booking, the server locks that specialist’s or place’s record and checks the time is free. If two requests arrive together, the second is always refused. A booking that ends at 10:00 and one that starts at 10:00 don’t clash. A test with two real concurrent connections proves it.' },
        { h: 'Times on the business’s clock', b: 'Each business has its own time zone, and the booking page shows times in it. When a guest in Dubai books a clinic in Riyadh, both see the same Riyadh time.' },
        { h: 'Verification on the server', b: 'The server issues the phone code and checks it itself, with a limit on attempts. Opening, cancelling or moving a booking takes its own secret link, or the full phone number with its proof.' },
      ],
      extras: [
        { h: 'When the guard hits an error', b: 'Before releasing a booking nobody answered, the guard checks it one last time and backs off if the customer has confirmed. If something fails at one business, it carries on with the others. If the language model takes more than eight seconds, the guard reads the reply using ready-made word lists.' },
        { h: 'The server sets the price', b: 'The server works out the price from the length and the peak hours, and ignores any price the browser sends. Nobody can change a price from their own device.' },
        { h: 'A test for every problem I found', b: 'I reviewed the whole project. For each serious problem I first wrote a test that failed, then fixed it until the test passed, and the test stayed in. Today there are 217 server tests on a real MySQL database, 197 for the interface, and an automated run through every screen.' },
      ],
    },
  },

  takharruj: {
    ar: {
      idea: 'منصة تدير مشاريع التخرّج من أول فكرة حتى الدرجة النهائية، بثلاثة أدوار منفصلة. الإدارة تنظّم الفصل وتجدول المناقشات. المشرف يراجع ويتابع ويقيّم. والطالب يقترح ويسلّم ويتناقش مع فريقه. والفكرة مرسومة أيضاً: «رحلة المشروع» شخصيات تمشي على مسار من الفكرة حتى التخرّج، وتظهر من الصفحة الرئيسية حتى لوحة الطالب.',
      problem: 'مشاريع التخرّج تُدار عادةً بجداول إكسل ورسائل بريد وأوراق. ولا يوجد مكان واحد يجيب عن أسئلة مثل: "أي المجموعات بلا مشرف؟" و"أي المراحل تأخّرت؟" و"متى المناقشة ومن في لجنتها؟". وحين تصل دفعة جديدة من 300 طالب، يستهلك الإدخال اليدوي وحده أسبوعاً، وتُجدول عشرات المناقشات على القاعات والممتحنين على ورقة.',
      solution: [
        { h: 'مساحة منفصلة لكل دور', b: 'لكل دور دخوله وصفحاته الخاصة، فلا يرى أحد إلا ما يخصّه. وأول ما يراه الطالب بطاقة مشروعه، وعليها المرحلة التي وصلها فريقه وما بعدها.' },
        { h: 'المسار كاملاً حتى المحضر', b: 'يبدأ المسار باقتراح يُقبل أو يُرفض. يضع المشرف خطة المراحل مرّة واحدة لكل مجموعاته، ثم تأتي التسليمات مع الملاحظات، ثم المناقشة بلجنة ورئيس ومحضر يمكن طباعته. وعند اعتماد الدرجة تُقفل، ولا تُفتح إلا بسبب مكتوب يُسجَّل في سجلّ التدقيق.' },
        { h: 'تحديث مباشر دون إعادة تحميل', b: 'الإشعارات والنقاشات تتحدّث وحدها، ورفع الملفات يظهر بشريط تقدّم يمكن إلغاؤه. وحين تُرصد الدرجة يرى الطالب رسماً لفريقه وهو يرمي القبعات.' },
      ],
      extras: [
        { h: 'شخصيات من مصدر واحد', b: 'الطالبة والمشرف والمسؤول واللجنة شخصيات مرسومة في ملف واحد، وتظهر في الصفحة الرئيسية وصفحة الدخول واللوحات. فإذا عُدّلت شخصية مرّة تغيّرت في كل مكان.' },
        { h: 'بالعربية والإنجليزية', b: 'نصوص اللوحات كلها بالعربية والإنجليزية. وهناك اختبار يفشل إذا ظهر نصّ بلا ترجمة.' },
        { h: 'الاختبارات', b: '481 اختباراً تغطّي الأدوار والصلاحيات والمناقشات والتحديث المباشر ووضع العرض، وتعمل على قاعدة بيانات منفصلة.' },
      ],
    },
    en: {
      idea: 'A platform that runs graduation projects from the first idea to the final grade, with three separate roles. The department organises the term and schedules defenses. The supervisor reviews, tracks and grades. The student proposes, submits and talks things through with the team. The idea is drawn as well: a "project journey" of characters walking a path from idea to graduation, shown from the home page through to the student dashboard.',
      problem: 'Graduation projects usually live in spreadsheets, email threads and paper. There’s no single place that answers "which groups have no supervisor yet?", "which milestones are overdue?" or "when is the defense, and who’s on the committee?". When a new intake is 300 rows, manual entry alone takes a week, and dozens of defenses get fitted around rooms and examiners on paper.',
      solution: [
        { h: 'A separate space for each role', b: 'Each role has its own sign-in and pages, so people only see their own part. The first thing a student sees is the project card, showing the step their team has reached and what comes next.' },
        { h: 'The whole path, down to the minutes', b: 'It starts with a proposal, accepted or rejected. The supervisor sets a stage plan once for all their groups. Then come submissions with notes, and a defense with a committee, a chair and printable minutes. Once a grade is approved it locks, and it only reopens with a written reason in the audit log.' },
        { h: 'Live updates, no reload', b: 'Notifications and discussions update by themselves, and uploads show a progress bar you can cancel. When a grade is recorded, the student sees a drawing of their team throwing their caps.' },
      ],
      extras: [
        { h: 'Characters from one source', b: 'The student, supervisor, admin and committee are characters drawn in a single file, and they appear on the home page, the sign-in page and the dashboards. Changing a character once changes it everywhere.' },
        { h: 'Arabic and English', b: 'All the dashboard text is in Arabic and English. A test fails if anything shows up untranslated.' },
        { h: 'Tests', b: '481 tests cover roles and permissions, defenses, live updates and demo mode. They run on a separate database.' },
      ],
    },
  },

  lamma: {
    ar: {
      idea: 'منصة كفالة أيتام بُنيت حول فكرة واحدة هي الشفافية. الكافل يعرف الطفل الذي يكفله باسمه وقصته وملفه الموثّق، ويصله تقرير مصوّر كل ثلاثة أشهر، وأرقام الإنفاق منشورة للجميع. فيها موقع عام بالعربية والإنجليزية، وخادم Laravel، ولوحة إدارة Vue، وبوابة للكافل، وكلها على أصل واحد.',
      problem: 'مواقع الخير تكتب أرقامها مباشرة في الواجهة، وجملة مثل "93% تصل للطفل" جملة تسويقية لا يستطيع أحد التحقق منها. والمشكلة التقنية أصعب: كيف تمنع كافلاً من كفالة الطفل نفسه مرّتين، وتسمح له في الوقت نفسه بالعودة بعد الإلغاء؟ وكيف تمنع الخصم المزدوج حين يضغط "ادفع" مرتين أو تعيد البوابة إرسال الإشعار؟',
      solution: [
        { h: 'كل رقم من قاعدة البيانات', b: 'رسم الإنفاق يجمع عمليات الصرف المعتمَدة، ونسبة ما وصل تُحسب منها، والزيارات الميدانية تُعدّ من سجلّاتها. لا يُكتب أي رقم في الصفحة يدوياً.' },
        { h: 'لا كفالة مكرّرة، والعودة ممكنة', b: 'لا يكفل الشخص الطفل نفسه مرّتين في وقت واحد، لكنه يستطيع العودة بعد الإلغاء. القيد العادي في قاعدة البيانات يمنع الأمرين معاً. لذلك أضفت عموداً قيمته 1 للكفالة النشطة وNULL للملغاة، ووضعت القيد الفريد عليه، فلا تُحسب الكفالات الملغاة.' },
        { h: 'شخصان على كل صرف', b: 'من سجّل الصرف لا يستطيع اعتماده، والخادم هو الذي يفحص ذلك. والعملية المعتمَدة لا تُعدَّل، وتُصحَّح بعملية تعكسها. ولكل دفعة مفتاح فريد في قاعدة البيانات، فلا يُخصم المبلغ مرّتين.' },
      ],
      extras: [
        { h: 'الموقع ولوحة الإدارة على نطاق واحد', b: 'الموقع العام ولوحة الإدارة والـ API على النطاق نفسه، فلا حاجة إلى CORS ولا إلى كوكيز بين المواقع. والجلسة محفوظة في كوكي HttpOnly لا يستطيع كود الصفحة قراءته.' },
        { h: 'الموقع العام يعمل والخادم متوقف', b: 'في الموقع نسخة محفوظة من محتواه. حين يعمل الخادم، تحلّ محلّها بيانات قاعدة البيانات. وإذا توقّف، يبقى الموقع يعمل ويعرض محتواه. وهناك اختبار يتأكّد من ذلك.' },
        { h: 'الاختبارات على MySQL', b: 'يستعمل المشروع ميزات في MySQL لا توجد في SQLite. لو اختبرته على SQLite، لنجحت الاختبارات وتعطّل الموقع الحقيقي. وهناك 53 اختباراً تمشي في الموقع من المتصفّح على API حقيقي.' },
      ],
    },
    en: {
      idea: 'An orphan-sponsorship platform built around one idea: transparency. The sponsor knows the child by name, with their story and a verified file. A photo report arrives every quarter, and spending figures are published for everyone. There’s a public site in Arabic and English, a Laravel server, a Vue admin panel and a sponsor portal, all on one origin.',
      problem: 'Charity sites type their numbers straight into the page. "93% reaches the child" is a marketing line nobody can check. The technical problem underneath is harder. How do you stop someone sponsoring the same child twice, but still let them come back after cancelling? And how do you make a double charge impossible when someone taps Pay twice or the gateway resends a webhook?',
      solution: [
        { h: 'Every figure comes from the database', b: 'The spending chart adds up approved disbursements, the share that arrived is calculated from them, and field visits are counted from their records. No figure is typed into the page by hand.' },
        { h: 'No double sponsorship, and you can come back', b: 'Nobody can sponsor the same child twice at once, but they can come back after cancelling. An ordinary database constraint would block both. So I added a column that is 1 for an active sponsorship and NULL for a cancelled one, and put the unique constraint on it. Cancelled sponsorships don’t count.' },
        { h: 'Two people on every payout', b: 'The person who recorded a disbursement can’t approve it, and the server checks this. An approved entry is never edited; a reversing entry corrects it. Every payment has a unique key in the database, so nobody is charged twice.' },
      ],
      extras: [
        { h: 'The site and the admin panel share one domain', b: 'The public site, the admin panel and the API share one domain, so there’s no need for CORS or cross-site cookies. The session lives in an HttpOnly cookie that code on the page can’t read.' },
        { h: 'The public site works with the server down', b: 'The site carries a saved copy of its content. When the server is up, data from the database takes its place. If the server goes down, the site keeps working and showing its content. A test checks this.' },
        { h: 'Tests run on MySQL', b: 'The project uses MySQL features that SQLite doesn’t have. Tests on SQLite would pass while the real site broke. Another 53 tests walk through the site in a browser against the real API.' },
      ],
    },
  },

  baydar: {
    ar: {
      idea: 'منصة ربحية للتاجر الإلكتروني الخليجي. تجمع الطلبات من كل متاجره، وتخصم من كل طلب تكاليفه حتى يظهر ربحه الحقيقي، وتتوقّع النقد والمخزون، وفيها مساعد يشرح الأرقام بالعربية. بدأ المشروع باسم Opsight، نظاماً عاماً للتشغيل وذكاء الأعمال، ثم ركّزته على السؤال الذي يدفع التاجر ليعرف جوابه: هل ربحت؟ والاسم من البيدر، المكان الذي يُفصل فيه الحب عن القش.',
      problem: 'لوحة المتجر تعرض المبيعات، لكن ما يقرّر بقاء الشركة موجود خارجها: رسوم الدفع والتقسيط، والشحن الذي يدفعه التاجر، والعمولة، والإيجار والرواتب، والنقد العالق، والمنتج الذي ينفد في رمضان. وأدوات التحليل الجاهزة لا تعرف أن الدينار بثلاث خانات عشرية، ولا أن العطلة الجمعة والسبت، ولا أن رمضان يأتي في شهر مختلف كل عام.',
      solution: [
        { h: 'الرقم نفسه في كل شاشة', b: 'الإيراد ومجمل الربح وصافي الربح تُحسب في مكان واحد، فلا تختلف من شاشة إلى أخرى. رسوم الدفع والعمولة والشحن تُحفظ على الطلب وقت حدوثها، ومعها تكلفة المنتج يوم بيعه. فإذا تغيّر السعر اليوم، يبقى ربح الأمس كما هو. وهناك اختبار يقارن الناتج بطلب محسوب يدوياً.' },
        { h: 'الربط مع المنصّات', b: 'يتصل بسلة وزد عبر OAuth وإشعارات موقَّعة، وبشوبيفاي وووكومرس. وهناك API عام بمفاتيح، واستيراد من Excel. وإذا وصل الطلب نفسه مرّتين، يُسجَّل مرّة واحدة.' },
        { h: '«اسأل بيدر»', b: 'مساعد مبني على Claude يشرح أرقام المتجر. يقرأ البيانات بصلاحيات من يسأل، فلا يعرض لأحد أكثر مما يحق له، ويظهر مصدر كل رقم بجانب الجواب. المبالغ يحسبها النظام، والمساعد يشرحها فقط. وهناك سقف شهري لتكلفة استعماله.' },
        { h: 'التوقّع', b: 'توقّع النقد لثلاثة عشر أسبوعاً من الطلبات والمصاريف، مع حدّ أمان يختاره المالك. وتوقّع المخزون حتى تاريخ نفاده بحسب سرعة البيع، ودقّته تُقاس على الأسابيع الأربعة الماضية. ومن الاثنين يخرج تقرير تمويل يُطبع للبنك.' },
      ],
      extras: [
        { h: 'آخر وحدة تُباع مرّة واحدة', b: 'إذا وصل طلبان على آخر وحدة، يأخذها أحدهما ويُرفض الآخر، ولا يُخصم المخزون مرّتين. ويثبت ذلك اختبار يفتح اتصالين حقيقيين بقاعدة البيانات.' },
        { h: 'الباقات يفرضها الخادم', b: 'أربع باقات بأسعار حقيقية. إذا وصل المتجر إلى حدّ باقته، لا يستطيع إضافة قناة أو مستخدم جديد، ويبقى كل ما سجّله يعمل. وتخبره الشاشة أي باقة تسمح بالإضافة.' },
        { h: 'الصفحة العامة تشرح الفكرة برسم', b: 'طلب حقيقي مرسوم كقرص، كل شريحة فيه بحجم تكلفة. مع النزول في الصفحة تطير الشرائح حتى يبقى الربح وحده. ومن اختار تقليل الحركة في جهازه يرى الصفحة كاملة دون حركة.' },
        { h: 'عربي وإنجليزي من أول لحظة', b: 'يضبط الخادم اللغة والاتجاه قبل أن تظهر الصفحة، فلا تنقلب أمام الزائر. يرى الزائر الجديد لغة متصفّحه، ويختار المستخدم شكل الأرقام الذي يناسبه.' },
      ],
    },
    en: {
      idea: 'A profit platform for online merchants in the Gulf. It pulls in orders from all their stores, subtracts every cost to get the real profit on each order, forecasts cash and stock, and has an assistant that explains the figures in Arabic. It started as Opsight, a general operations and business intelligence system. I narrowed it to the one question a merchant will pay to have answered: did I make money? The name comes from the threshing floor, where grain is separated from chaff.',
      problem: 'The store’s dashboard shows sales. What decides whether the company survives is outside it: payment and instalment fees, the shipping the merchant pays, commission, rent and salaries, cash that’s tied up, the product that runs out in Ramadan. Off-the-shelf analytics don’t know that a dinar has three decimal places, that the weekend is Friday and Saturday, or that Ramadan falls in a different month each year.',
      solution: [
        { h: 'The same figure on every screen', b: 'Revenue, gross profit and net profit are calculated in one place, so they never differ between screens. Payment fees, commission and shipping are saved on the order when they happen, along with what the product cost that day. If a price changes today, yesterday’s profit stays the same. A test compares the result with an order worked out by hand.' },
        { h: 'Connected to the platforms', b: 'It connects to Salla and Zid through OAuth and signed webhooks, and to Shopify and WooCommerce. There’s also a public API with keys, and an Excel import. If the same order arrives twice, it’s recorded once.' },
        { h: 'Ask Baydar', b: 'An assistant built on Claude that explains the store’s figures. It reads data with the asker’s own permissions, so nobody is shown more than they’re allowed to see, and the source of each figure appears next to the answer. The system does the calculations and the assistant only explains them. A monthly cap limits what it can cost.' },
        { h: 'Forecasting', b: 'Cash is forecast thirteen weeks ahead from orders and expenses, against a safety line the owner picks. Stock is forecast to the day it runs out, based on how fast it sells, with accuracy measured over the last four weeks. Together they produce a financing report you can print for the bank.' },
      ],
      extras: [
        { h: 'The last unit sells once', b: 'If two orders go for the last unit, one gets it and the other is refused, with no double deduction. A test with two real database connections proves it.' },
        { h: 'Plans enforced on the server', b: 'Four plans at real prices. A store that reaches its plan’s limit can’t add a new channel or user, but everything already recorded keeps working. The screen says which plan allows more.' },
        { h: 'The public page explains the idea with a drawing', b: 'A real order is drawn as a disc, with each slice sized to one cost. As you scroll, the slices fly away until only the profit is left. If your device is set to reduce motion, you get the full page without the movement.' },
        { h: 'Arabic and English from the first moment', b: 'The server sets the language and direction before the page appears, so it doesn’t flip in front of the visitor. A first-time visitor sees their browser’s language, and users choose which style of digits they prefer.' },
      ],
    },
  },
};
