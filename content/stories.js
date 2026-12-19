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
        { h: 'نظام الملاءمة', b: 'ثلاث قواعد تُحسب على غرفة الزبون نفسها: أن تتّسع القطعة لأطول جدار، وألّا تأخذ أكثر من ٦٠٪ من الأرضية، وأن يكون لها وجه أقل من ٨٠ سم يمرّ من الباب. وإذا خالفت القطعة أكثر من قاعدة، يرى الزبون أسوأها أيّاً كان ترتيبها في الفحص.' },
        { h: 'طريق القطعة إلى بيتك', b: 'باب البيت، ثم المصعد أو الدرج ومنعطفه، ثم درج الفيلا الداخلي، والقطعة بالمقاس الذي تُحمل به. أسوأ خطوة هي التي تحدّد النتيجة، ويظهر اسمها. والخطوة التي لم تُقَس تبقى «لم يُفحص». وإذا كانت البلكونة هي الطريق الوحيد، يقول النظام: بالرافعة. يُحفظ الطريق مع الطلب لمن يوصّله، وبعد التسليم نسأل الزبون مرّة واحدة: هل دخلت؟' },
        { h: 'الضريبة والتوصيل والإرجاع', b: 'الأسعار تشمل ضريبة ١٥٪، وكل طلب يحفظ النسبة التي بيع بها. الفاتورة الضريبية المبسّطة برمز ZATCA تصدر فقط إذا وُجد رقم ضريبي، وبعد إتمام البيع. رسوم كل مدينة وأيام التوصيل ومدّة الإرجاع يحدّدها صاحب المتجر، وما لم يحدّده بعد تكتب الواجهة أنه يُتّفق عليه عند التواصل.' },
        { h: 'المخزون في قاعدة البيانات', b: 'عند الشراء يُقفل صف المنتج داخل المعاملة التي تكتب الطلب، فلا يحصل شخصان على آخر قطعة. وإذا كان في السلة سطر واحد غير متوفّر، يفشل الطلب كله. والإلغاء أو استلام الإرجاع يعيد المخزون مرّة واحدة فقط.' },
      ],
      extras: [
        { h: 'الإرجاع وما تكشفه أسبابه', b: 'يطلب الزبون الإرجاع ويذكر السبب خلال المدّة التي حدّدها المتجر. توافق اللوحة أو ترفض، ثم تستلم القطع وتعيدها إلى المخزون. وتعدّ النظرة العامة الأسباب، فتُظهر الأرقام هل صار الإرجاع بسبب المقاس قليلاً فعلاً. ولهذا بُني المتجر.' },
        { h: 'حساب تجريبي للقراءة فقط', b: 'دور «مشاهد» يرى لوحة التحكم كاملة، لكن أي حفظ أو حذف يحاوله يُرفض برسالة، ولا يستطيع تعديل حسابه. لهذا بيانات دخوله مكتوبة على صفحة الدخول ليجرّبها أي شخص.' },
        { h: 'قواعد التصميم مكتوبة كاختبارات', b: 'قواعد التصميم اختبارات تعمل على قوالب Blade: كل لون يأتي من ملف الرموز، ولا استعلامات داخل القوالب، وكل صورة تمرّ عبر مكوّن واحد. إذا خالف أحد قاعدة منها، يفشل الاختبار.' },
        { h: 'العربية أولاً، برابطين', b: 'لكل صفحة رابط /ar وآخر /en، والعربية هي الافتراضية. وهناك وسوم hreflang وخريطة موقع باللغتين، والروابط القديمة تُحوَّل إلى الجديدة.' },
      ],
    },
    en: {
      idea: 'An Arabic-first furniture store that answers the two questions furniture buyers actually have: will this piece fit my room, and will it even get there? The customer saves the room and the way in once. After that, every piece tells them whether it works in their home. Around that is a shop set up for Saudi Arabia: riyals, VAT, a ZATCA invoice, delivery cities and returns.',
      problem: 'Furniture is where online shopping fails most often. Every store shows a photo on white and a measurement in centimetres that means nothing to anyone. So the piece arrives and swallows the room, or it fits the room but gets stuck in the lift or at the turn of the stairs. The second problem is that shops promise things nobody has decided: delivery fees, a delivery day, a return period, a “tax” invoice.',
      solution: [
        { h: 'The fit system', b: 'Three rules, worked out against the customer’s own room. The piece has to fit the longest wall, take up no more than 60% of the floor, and have one side under 80 cm so it clears a doorway. If it breaks more than one rule, the customer sees the worst one, whatever order they were checked in.' },
        { h: 'The way in', b: 'The front door, then the lift or the stairs and their turn, then a villa’s inner stairs, with the piece at the size it’s carried. The worst step decides the result and is named. A step nobody measured stays marked unchecked. If the balcony is the only way in, it says: by hoist. The route is saved with the order for whoever delivers it, and after delivery we ask the customer once: did it get in?' },
        { h: 'VAT, delivery and returns', b: 'Prices include 15% VAT, and each order keeps the rate it was sold at. The simplified tax invoice with its ZATCA QR code is issued only when there’s a VAT number, and only after the sale. The shop owner sets each city’s fee, the delivery days and the return period. Until they do, the storefront says these are agreed on contact.' },
        { h: 'Stock decided in the database', b: 'Checkout locks the product row inside the transaction that writes the order, so two people can’t both get the last piece. If one line in the cart is unavailable, the whole order fails. Cancelling, or receiving a return, puts stock back exactly once.' },
      ],
      extras: [
        { h: 'Returns, and what the reasons show', b: 'The customer asks for a return and gives a reason, within the shop’s return period. The panel approves or declines, then takes the pieces back into stock. The overview counts the reasons, so the numbers show whether size-related returns really are few. That’s what the shop was built for.' },
        { h: 'A read-only demo account', b: 'A viewer role sees the whole panel, but any save or delete it tries is refused with a message, and it can’t change its own account. That’s why its login details are printed on the sign-in page for anyone to try.' },
        { h: 'Design rules written as tests', b: 'The design rules are unit tests over the Blade templates: every colour comes from the token file, no queries inside a template, every photograph goes through one component. Break one of these rules and a test fails.' },
        { h: 'Arabic first, at two addresses', b: 'Every page has an /ar and an /en address, with Arabic as the default. There are hreflang tags and a sitemap in both languages, and the old addresses redirect.' },
      ],
    },
  },

  booking: {
    ar: {
      idea: 'منصة حجز مواعيد عربية للمنشآت الخدمية. لكل منشأة صفحة حجز باسمها، والعميل يحجز من جواله دون أن ينشئ حساباً، والمنشأة تدير يومها من لوحة تحكم واحدة. وأضفت فوقها مساعداً لمتابعة الحضور، لأن الموعد المحجوز الذي يبقى فارغاً هو ما يكلّف هذه المنشآت فعلاً.',
      problem: 'ما تخسره العيادة أو الصالون فعلاً هو العميل الذي يحجز ولا يحضر، أكثر من قلّة الحجوزات. وتحت ذلك ثلاث مشاكل تقع فيها أغلب أنظمة الحجز. الأولى: مشغّلان يؤكّدان الموعد نفسه في الثانية نفسها، والفحص قبل الكتابة لا يمنع أيّاً منهما. الثانية: صفحة الحجز تحسب الأوقات بساعة جهاز الزائر، فزائر في دبي يحجز عيادة في الرياض يختار العاشرة، فيصل الطلب على أنه التاسعة بتوقيت الرياض ويُرفض. الثالثة: صفحة «حجزي» كانت تفتح الحجز برقمه وآخر أربعة أرقام من الجوال، مع أن أرقام الحجوزات متسلسلة والجوال ليس سراً.',
      solution: [
        { h: 'القفل داخل المعاملة', b: 'يقفل الـ API صف المورد ويفحص التداخل داخل المعاملة التي تكتب الحجز، فيخسر الطلب الثاني دائماً. والتداخل محسوب بفترات نصف مفتوحة: موعد ينتهي ١٠:٠٠ وآخر يبدأ ١٠:٠٠ لا يتعارضان. ويثبت ذلك اختبار يفتح جلستين متزامنتين حقيقيتين.' },
        { h: 'الأوقات بساعة المنشأة', b: 'لكل منشأة منطقتها الزمنية، وصفحات العميل تضبط تواريخها على تلك الساعة. هكذا يحسب الكود نفسه أوقات المنشأة ويعرضها أينما كان الزائر، وتصل الأوقات إلى الخادم بصيغة UTC صريحة.' },
        { h: 'التحقق على الخادم', b: 'رمز التحقق من الجوال كان يُنشأ ويُفحص في المتصفح، والآن يصدره الخادم ويفحصه مع حدّ لعدد المحاولات. ولإدارة الحجز يلزم رابط سرّي عشوائي مخزَّن مجزّأً، أو رقم الجوال كاملاً مع إثباته. والإلغاء والتأجيل يطلبان الإثبات نفسه.' },
      ],
      extras: [
        { h: 'المساعد حين يحدث خطأ', b: 'قبل أن يحرّر المساعد موعداً لم يردّ عليه أحد، يعيد قراءة الصف تحت قفل، ويتراجع إن كان العميل قد أكّده في الأثناء. وخطأ عند منشأة واحدة لم يعد يوقف الجولة عن البقية. والنموذج اللغوي له مهلة ثماني ثوانٍ، وبعدها يرجع المساعد إلى قوائم الكلمات.' },
        { h: 'السعر يحدده الخادم', b: 'سعر المدة وسعر الذروة المسائية يحسبهما الخادم، ويتجاهل أي سعر يرسله المتصفح. والقاعدة نفسها موجودة في المتصفح والخادم، وتُختبر في الاثنين بالحالات نفسها، لذلك يتفق العرض التجريبي مع الخادم الحقيقي.' },
        { h: 'مراجعة كاملة، ولكل مشكلة اختبار', b: 'مرّ المشروع كله بمراجعة. كل مشكلة حرجة أو عالية أُثبتت أولاً باختبار يفشل، ثم أُصلحت حتى نجح الاختبار، وبقيت الاختبارات في المشروع. اليوم فيه ٢١٧ اختبار PHPUnit على قاعدة MySQL حقيقية، و١٩٧ اختبار Vitest، وجولة Playwright على كل شاشة تفشل عند أي خطأ في الكونسول.' },
      ],
    },
    en: {
      idea: 'An Arabic-first booking platform for service businesses. Each business gets its own booking page, customers book from their phone without an account, and the business runs its day from one console. On top of that I added an appointment guard, because a booked slot that ends up empty is what really costs these businesses.',
      problem: 'For a clinic or a salon, the real loss is the customer who books and doesn’t show up, more than a lack of bookings. Underneath that are three problems most booking systems have. Two operators confirm the same slot in the same second, and checking before writing stops neither of them. The booking page works out times on the visitor’s device clock, so a guest in Dubai booking a Riyadh clinic picks 10:00, the request goes out as 09:00 Riyadh time, and it’s refused. And the “my booking” page used to open a booking with its reference and the last four digits of a phone number, though references are sequential and phone numbers aren’t secret.',
      solution: [
        { h: 'Locking inside the transaction', b: 'The API locks the resource row and checks for an overlap inside the transaction that writes the booking, so the second request always loses. Overlaps are half-open: a booking that ends at 10:00 and one that starts at 10:00 don’t clash. A test with two real concurrent connections proves it.' },
        { h: 'Times on the business’s clock', b: 'Each business has its own time zone, and the guest pages set their dates on that clock. So the same code works out and shows the business’s local times wherever the guest is, and times reach the server as plain UTC.' },
        { h: 'Verification on the server', b: 'The phone code used to be created and checked in the browser. Now the server issues and checks it, with a limit on attempts. To manage a booking you need a random secret link, stored hashed, or the full phone number with its proof. Cancelling and rescheduling ask for the same.' },
      ],
      extras: [
        { h: 'When the guard hits an error', b: 'Before releasing a booking nobody answered, the guard re-reads the row under a lock and backs off if the customer confirmed in the meantime. An error at one business no longer stops the run for the others. The language model gets eight seconds, then the guard falls back to word lists.' },
        { h: 'The server sets the price', b: 'The server works out the length price and the evening-peak price, and ignores any price the browser sends. The same rule lives in the browser and the API, and both are tested against the same cases, so the demo and the real backend agree.' },
        { h: 'A full review, with a test for each finding', b: 'The whole project went through a review. Every critical or high finding was first proven with a failing test, then fixed until the test passed, and the tests stayed in. Today there are 217 PHPUnit tests on a real MySQL database, 197 Vitest tests, and a Playwright run through every screen that fails on any console error.' },
      ],
    },
  },

  takharruj: {
    ar: {
      idea: 'منصة تدير مشاريع التخرّج من أول فكرة حتى الدرجة النهائية، بثلاثة أدوار منفصلة. الإدارة تنظّم الفصل وتجدول المناقشات. المشرف يراجع ويتابع ويقيّم. والطالب يقترح ويسلّم ويتناقش مع فريقه. والفكرة مرسومة أيضاً: «رحلة المشروع» شخصيات تمشي على مسار من الفكرة حتى التخرّج، وتظهر من الصفحة الرئيسية حتى لوحة الطالب.',
      problem: 'مشاريع التخرّج تُدار عادةً بجداول إكسل ورسائل بريد وأوراق. ولا يوجد مكان واحد يجيب عن أسئلة مثل: "أي المجموعات بلا مشرف؟" و"أي المراحل تأخّرت؟" و"متى المناقشة ومن في لجنتها؟". وحين تصل دفعة جديدة من ٣٠٠ طالب، يستهلك الإدخال اليدوي وحده أسبوعاً، وتُجدول عشرات المناقشات على القاعات والممتحنين على ورقة.',
      solution: [
        { h: 'مساحة منفصلة لكل دور', b: 'لكل دور حارس مصادقة ومسارات خاصة به، فلا يرى أحد إلا ما يخصّه. وأول ما يراه الطالب بطاقة مشروعه: فريقه الحقيقي واقف عند المرحلة التي وصلها، والمشرف عند الموافقة، واللجنة عند المناقشة.' },
        { h: 'المسار كاملاً حتى المحضر', b: 'يبدأ المسار باقتراح يُقبل أو يُرفض. يضع المشرف خطة المراحل مرّة واحدة لكل مجموعاته، ثم تأتي التسليمات مع الملاحظات، ثم المناقشة بلجنة ورئيس ومحضر يمكن طباعته. وعند اعتماد الدرجة تُقفل، ولا تُفتح إلا بسبب مكتوب يُسجَّل في سجلّ التدقيق.' },
        { h: 'تحديث مباشر دون إعادة تحميل', b: 'الإشعارات وأرقام الشريط الجانبي والنقاشات تتحدّث وحدها، والرفع يظهر بشريط تقدّم يمكن إلغاؤه. وحين تُرصد درجة الطالب يرى لحظة تخرّج: فريقه يرمي القبعات بينما تُعدّ الدرجة.' },
      ],
      extras: [
        { h: 'شخصيات من مصدر واحد', b: 'الطالبة والمشرف والمسؤول واللجنة رموز SVG في ملف واحد. تستعملها الصفحة الرئيسية وصفحة الدخول واللوحات والحالات الفارغة والجولة التعريفية، فإذا عُدّلت شخصية مرّة تغيّرت في كل مكان.' },
        { h: 'بالعربية والإنجليزية', b: 'كل نصّ في اللوحات مفتاحه هو النص العربي، وترجمته في ملفات JSON لكل قسم. وهناك اختبار يفشل إذا ظهر نصّ بلا ترجمة، أو فقدت ترجمة أحد متغيّراتها.' },
        { h: 'الاختبارات', b: '٤٨١ اختباراً تغطّي الأدوار والصلاحيات والمناقشات والتحديث المباشر ووضع العرض. تعمل على قاعدة بيانات اختبار منفصلة، وكل اختبار داخل معاملة.' },
      ],
    },
    en: {
      idea: 'A platform that runs graduation projects from the first idea to the final grade, with three separate roles. The department organises the term and schedules defenses. The supervisor reviews, tracks and grades. The student proposes, submits and talks things through with the team. The idea is drawn as well: a "project journey" of characters walking a path from idea to graduation, shown from the home page through to the student dashboard.',
      problem: 'Graduation projects usually live in spreadsheets, email threads and paper. There’s no single place that answers "which groups have no supervisor yet?", "which milestones are overdue?" or "when is the defense, and who’s on the committee?". When a new intake is 300 rows, manual entry alone takes a week, and dozens of defenses get fitted around rooms and examiners on paper.',
      solution: [
        { h: 'A separate space for each role', b: 'Each role has its own auth guard and routes, so people only see their own part. Students land on their project card: their real team stands at its current step, the supervisor at approval, and the committee at the defense.' },
        { h: 'The whole path, down to the minutes', b: 'It starts with a proposal, accepted or rejected. The supervisor sets a stage plan once for all their groups. Then come submissions with notes, and a defense with a committee, a chair and printable minutes. Once a grade is approved it locks, and it only reopens with a written reason in the audit log.' },
        { h: 'Live updates, no reload', b: 'Notifications, sidebar counts and discussions update by themselves, and uploads show a progress bar you can cancel. When a student’s grade is recorded, they get a graduation moment: the team throws their caps while the grade counts up.' },
      ],
      extras: [
        { h: 'Characters from one source', b: 'The student, supervisor, admin and committee are SVG symbols in a single file. The home page, the sign-in page, the dashboards, the empty states and the welcome tour all use them, so changing a character once changes it everywhere.' },
        { h: 'Arabic and English', b: 'Every dashboard string is keyed by its Arabic text, with translations in JSON files for each area. A test fails if a string shows up untranslated or a translation loses a placeholder.' },
        { h: 'Tests', b: '481 tests cover roles and permissions, defenses, live updates and demo mode. They run on a separate test database, each inside a transaction.' },
      ],
    },
  },

  lamma: {
    ar: {
      idea: 'منصة كفالة أيتام بُنيت حول فكرة واحدة هي الشفافية. الكافل يعرف الطفل الذي يكفله باسمه وقصته وملفه الموثّق، ويصله تقرير مصوّر كل ثلاثة أشهر، وأرقام الإنفاق منشورة للجميع. فيها موقع عام بالعربية والإنجليزية، وخادم Laravel، ولوحة إدارة Vue، وبوابة للكافل، وكلها على أصل واحد.',
      problem: 'مواقع الخير تكتب أرقامها مباشرة في الواجهة، وجملة مثل "٩٣٪ تصل للطفل" جملة تسويقية لا يستطيع أحد التحقق منها. والمشكلة التقنية أصعب: كيف تمنع كافلاً من كفالة الطفل نفسه مرّتين، وتسمح له في الوقت نفسه بالعودة بعد الإلغاء؟ وكيف تمنع الخصم المزدوج حين يضغط "ادفع" مرتين أو تعيد البوابة إرسال الإشعار؟',
      solution: [
        { h: 'كل رقم من قاعدة البيانات', b: 'حلقة الإنفاق مجموع الصرف المعتمَد، ونسبة الوصول ناتج قسمة، وعدد الزيارات الميدانية عدّ فعلي. لا يوجد رقم مكتوب يدوياً في الواجهة.' },
        { h: 'قيد جزئي لا يدعمه MySQL', b: 'عمود مولَّد قيمته ١ للكفالات النشطة وNULL لغيرها، وعليه قيد فريد مع الكافل والطفل. ولأن MySQL يستثني NULL من القيود الفريدة، لا تمنع الكفالات الملغاة الكافل من العودة.' },
        { h: 'أربع أعين على كل صرف', b: 'من سجّل الصرف لا يستطيع اعتماده، وهذا يفحصه كود السياسة على الخادم. والقيد المعتمَد لا يُعدَّل، وإنما يُعكَس بقيد مضاد. ومفتاح idempotency فريد يجعل الخصم المزدوج مستحيلاً على مستوى المحرّك.' },
      ],
      extras: [
        { h: 'كل شيء على أصل واحد', b: 'الموقع العام ولوحة الإدارة والـ API على النطاق نفسه. لذلك لا حاجة إلى CORS ولا إلى كوكيز بين المواقع، وسياسة أمن المحتوى في أضيق صورة ممكنة. والجلسة محفوظة في كوكي HttpOnly، وليست توكن في localStorage.' },
        { h: 'الموقع العام يعمل والخادم متوقف', b: 'ملف البيانات يعمل كبذرة وكطبقة ترطيب معاً. قيمه المكتوبة تكفي لتشغيل الموقع دون API، وحين يكون الخادم متاحاً تستبدلها دالّة الترطيب بما في قاعدة البيانات. وإذا سقط الخادم يبقى الموقع يعرض محتوى صحيحاً، وهذا مختبَر.' },
        { h: 'الاختبارات على MySQL', b: 'المخطّط يعتمد على عمود مولَّد وفهرس نصّي كامل، وكلاهما غير موجود في SQLite. لو كانت الاختبارات على SQLite لنجحت بينما يتعطّل الإنتاج. وهناك ٥٣ اختبار متصفّح Playwright تمشي في الموقع على API حقيقي.' },
      ],
    },
    en: {
      idea: 'An orphan-sponsorship platform built around one idea: transparency. The sponsor knows the child by name, with their story and a verified file. A photo report arrives every quarter, and spending figures are published for everyone. There’s a public site in Arabic and English, a Laravel server, a Vue admin panel and a sponsor portal, all on one origin.',
      problem: 'Charity sites type their numbers straight into the page. "93% reaches the child" is a marketing line nobody can check. The technical problem underneath is harder. How do you stop someone sponsoring the same child twice, but still let them come back after cancelling? And how do you make a double charge impossible when someone taps Pay twice or the gateway resends a webhook?',
      solution: [
        { h: 'Every figure comes from the database', b: 'The spending ring adds up approved disbursements, the reach percentage is a division, and the field-visit number is a real count. No figure is typed into the page by hand.' },
        { h: 'A partial constraint MySQL doesn’t support', b: 'A generated column is 1 for active sponsorships and NULL for the rest, and a unique key covers sponsor, child and that column. MySQL leaves NULL out of unique constraints, so a cancelled sponsorship never stops a sponsor coming back.' },
        { h: 'Four eyes on every disbursement', b: 'The person who recorded a disbursement can’t approve it, and the policy code on the server checks this. An approved entry is never edited; it’s reversed with a counter-entry. A unique idempotency key makes a double charge impossible at the engine level.' },
      ],
      extras: [
        { h: 'Everything on one origin', b: 'The public site, the admin panel and the API share one domain. That means no CORS, no cross-site cookies, and the tightest content-security policy possible. The session lives in an HttpOnly cookie, not a token in localStorage.' },
        { h: 'The public site works with the server down', b: 'The data file is both the seed and the hydration layer. Its written values are enough to run the site with no API, and when the server is up, a hydrate step replaces them with database values. If the server goes down, the site still shows correct content. That’s tested.' },
        { h: 'Tests run on MySQL', b: 'The schema relies on a generated column and a full-text index, and SQLite has neither. Tests on SQLite would pass while production broke. On top of that, 53 Playwright browser tests walk through the site against the real API.' },
      ],
    },
  },

  baydar: {
    ar: {
      idea: 'منصة ربحية للتاجر الإلكتروني الخليجي. تجمع الطلبات من كل متاجره، وتخصم من كل طلب تكاليفه حتى يظهر ربحه الحقيقي، وتتوقّع النقد والمخزون، وفيها مساعد يشرح الأرقام بالعربية. بدأ المشروع باسم Opsight، نظاماً عاماً للتشغيل وذكاء الأعمال، ثم ركّزته على السؤال الذي يدفع التاجر ليعرف جوابه: هل ربحت؟ والاسم من البيدر، المكان الذي يُفصل فيه الحب عن القش.',
      problem: 'لوحة المتجر تعرض المبيعات، لكن ما يقرّر بقاء الشركة موجود خارجها: رسوم الدفع والتقسيط، والشحن الذي يدفعه التاجر، والعمولة، والإيجار والرواتب، والنقد العالق، والمنتج الذي ينفد في رمضان. وأدوات التحليل الجاهزة لا تعرف أن الدينار بثلاث خانات عشرية، ولا أن العطلة الجمعة والسبت، ولا أن رمضان يأتي في شهر مختلف كل عام.',
      solution: [
        { h: 'تعريف واحد لكل مؤشر', b: 'الإيراد ومجمل الربح وهامش المساهمة وصافي الربح كلها في حاسبة واحدة، تجمع بـ SQL على أعمدة DECIMAL. رسوم الدفع والعمولة والشحن تُثبَّت على الطلب وقت حدوثها، والتكلفة تؤخذ من لقطة سطر الطلب، فلا يتغيّر ربح الأمس إذا تغيّر سعر اليوم. وهناك اختبار يحسب يدوياً طلب تمارا بشحن مجاني، ويطابق الناتج بالرقم.' },
        { h: 'الربط مع المنصّات', b: 'سلة وزد عبر تفويض OAuth وأحداث موقَّعة، وشوبيفاي على إصدار API محدّد، وووكومرس بالطريقة التي تُضبط بها المتاجر فعلاً. وهناك API عام بمفاتيح، واستيراد من Excel. التواريخ تُحفظ بتوقيت UTC، والطلب المكرَّر لا يُسجَّل مرتين.' },
        { h: '«اسأل بيدر»', b: 'مساعد مبني على Claude يقرأ الأرقام عبر أدوات ينفّذها الخادم بصلاحيات من يسأل، فلا يرى أكثر مما يحق له. ومصدر كل رقم يظهر بجانب الجواب. المساعد لا يحسب المبالغ بنفسه، وهناك سقف شهري للاستهلاك حتى لا تخرج التكلفة عن السيطرة.' },
        { h: 'التوقّع', b: 'توقّع النقد لثلاثة عشر أسبوعاً من الطلبات والمصاريف، مع حدّ أمان يختاره المالك. وتوقّع المخزون حتى تاريخ نفاده بحسب سرعة البيع، ودقّته تُقاس على الأسابيع الأربعة الماضية. ومن الاثنين يخرج تقرير تمويل يُطبع للبنك.' },
      ],
      extras: [
        { h: 'آخر وحدة تُباع مرّة واحدة', b: 'تأكيد الطلب يعيد قراءته وهو مقفول داخل المعاملة. فإذا وصل طلبان على آخر وحدة، يأخذها أحدهما، ويتلقّى الآخر 409 دون خصم مزدوج. ويثبت ذلك اختبار بجلستين حقيقيتين على قاعدة البيانات.' },
        { h: 'الباقات يفرضها الخادم', b: 'أربع باقات بأسعار حقيقية. الحدّ يمنع إضافة شيء جديد فقط، سواء كان قناة أو مستخدماً أو سؤالاً، ولا يوقف أي شيء مسجّل من قبل. والرفض يرجع بالرمز 402 ويذكر الباقة التي تسمح بالإضافة، والشاشة تقول ذلك قبل إرسال الطلب.' },
        { h: 'الصفحة العامة وفكرة البيدر', b: 'طلب حقيقي مرسوم كقرص، كل شريحة فيه بحجم تكلفة. مع النزول في الصفحة تطير الشرائح بـ GSAP حتى يبقى الربح وحده على شكل شعار بيدر. خلف العنوان ريح تتحرّك مع يد الزائر، وجولة في المنتج تقترب من الرقم الذي يجيب عن كل سؤال. ومن اختار تقليل الحركة يرى الصفحة كاملة دون حركة.' },
        { h: 'عربي وإنجليزي بلا مكتبة', b: 'قاموسان، في كل منهما أكثر من ألفين وستمئة سطر. الخادم يضبط الاتجاه واللغة من أول عرض، فلا تظهر الصفحة من اليسار ثم تنقلب. الزائر الجديد يرى لغة متصفّحه، والأرقام لاتينية أو هندية حسب ما يختاره المستخدم.' },
      ],
    },
    en: {
      idea: 'A profit platform for online merchants in the Gulf. It pulls in orders from all their stores, subtracts every cost to get the real profit on each order, forecasts cash and stock, and has an assistant that explains the figures in Arabic. It started as Opsight, a general operations and business intelligence system. I narrowed it to the one question a merchant will pay to have answered: did I make money? The name comes from the threshing floor, where grain is separated from chaff.',
      problem: 'The store’s dashboard shows sales. What decides whether the company survives is outside it: payment and instalment fees, the shipping the merchant pays, commission, rent and salaries, cash that’s tied up, the product that runs out in Ramadan. Off-the-shelf analytics don’t know that a dinar has three decimal places, that the weekend is Friday and Saturday, or that Ramadan falls in a different month each year.',
      solution: [
        { h: 'Each metric defined once', b: 'Revenue, gross profit, contribution margin and net profit all live in one calculator, which aggregates in SQL over DECIMAL columns. Payment fees, commission and shipping are fixed on the order when they happen, and cost comes from a snapshot on the order line, so today’s price can’t change yesterday’s profit. One test works out a Tamara order with free shipping by hand and checks it matches the figure.' },
        { h: 'Connected to the platforms', b: 'Salla and Zid connect through OAuth and signed webhooks, Shopify on a pinned API version, and WooCommerce the way real stores actually set it up. There’s also a public API with keys, and an Excel import. Times are stored in UTC, and a repeated order is never recorded twice.' },
        { h: 'Ask Baydar', b: 'An assistant built on Claude. It reads the figures through tools the server runs with the asker’s permissions, so it never sees more than they’re allowed to. The source of every figure appears next to the answer. It doesn’t do the money arithmetic itself, and a monthly cap keeps usage costs from running away.' },
        { h: 'Forecasting', b: 'Cash is forecast thirteen weeks ahead from orders and expenses, against a safety line the owner picks. Stock is forecast to the day it runs out, based on how fast it sells, with accuracy measured over the last four weeks. Together they produce a financing report you can print for the bank.' },
      ],
      extras: [
        { h: 'The last unit sells once', b: 'Confirming an order re-reads it under a lock inside the transaction. If two orders go for the last unit, one gets it and the other gets a 409, with no double deduction. A test with two real database connections proves it.' },
        { h: 'Plans enforced on the server', b: 'Four plans at real prices. A limit only blocks adding something new, whether a channel, a user or a question, and never stops anything already recorded. The refusal comes back as a 402 naming the plan that allows it, and the screen says so before the request is sent.' },
        { h: 'The public page and the threshing floor', b: 'A real order is drawn as a disc, with each slice sized to one cost. As you scroll, GSAP blows the slices away until only the profit is left, in the shape of Baydar’s logo. Wind behind the headline follows the visitor’s hand, and a product tour zooms in on the figure that answers each question. If you’ve asked for reduced motion, you get the full page without the movement.' },
        { h: 'Arabic and English without a library', b: 'Two dictionaries, each over 2,600 lines. The server sets the direction and language on the first render, so the page doesn’t flash left to right first. A first-time visitor sees their browser’s language, and digits are Latin or Arabic-Indic, whichever the user chooses.' },
      ],
    },
  },
};
