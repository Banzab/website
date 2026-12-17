// Arabic text for the Banzab pages. English text lives in the pages and the
// content system; a page uses these words when its address starts with /ar.
// The franchising page keeps its own file (utils/franchising.js).
//
// Brand and place names stay in Latin letters, as on signs and packaging.
// The same rules as English apply: no supplier names, no sales figures,
// "12 cafés open or under construction", and "Kurdistan Region, Iraq" together.
const contactLine =
  "واتساب والبريد الإلكتروني أسرع طريقتين للوصول إلينا. نردّ عادةً خلال ساعتين إلى ثلاث ساعات، من الأحد إلى الخميس، من 9 صباحاً إلى 5 مساءً.";

const pillars = [
  {
    title: "نصنعها ونورّدها بأنفسنا",
    description: "نصنّع بضائعنا ونستوردها بأنفسنا من ثمانية بلدان، ولذلك نعرف ما يدخل في كل منتج.",
  },
  {
    title: "مجرَّبة في مقاهينا أولاً",
    description: "قهوة Gravaa تُقدَّم في مقاهينا ومنتجات Pyarra على رفوفنا قبل أن نعرض أيّاً منهما على غيرنا.",
  },
  {
    title: "مصمَّمة للزبائن الدائمين",
    description: "أربعة من مقاهينا في أربيل لا تغلق أبداً، وتطبيق المكافآت في الطريق. الزبائن الذين يعودون هم من نبني لأجلهم.",
  },
];

export default {
  chrome: {
    nav: {
      home: "الرئيسية",
      brands: "علاماتنا",
      franchising: "الامتياز",
      newsroom: "الأخبار",
      story: "قصتنا",
      contact: "اتصل بنا",
      getInTouch: "تواصل معنا",
    },
    language: "اللغة",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    englishOnly: "هذه الصفحة متاحة بالإنجليزية فقط حالياً.",
    whatsapp: "واتساب",
    footer: {
      tagline: "نبني علامات للأغذية والمشروبات من أربيل منذ 2018.",
      navigation: "الأقسام",
      contact: "التواصل",
      address1: "القرية الإسبانية، رقم 272، أربيل،",
      address2: "إقليم كوردستان، العراق",
      social: "وسائل التواصل",
      rights: "جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
    },
  },

  home: {
    seoTitle: "Banzab Co. | علامات أغذية ومشروبات من أربيل",
    seoDescription:
      "Banzab هي الشركة التي تقف خلف Smoothie Season و Gravaa و Pyarra من أربيل في العراق. نبني علامات للأغذية والمشروبات ونتابع صنع منتجاتها وتوريدها وبيعها.",
    heroHeading: "مبنيّة على أرضٍ أعلى.",
    heroText:
      "Banzab هي الشركة التي تقف خلف Smoothie Season و Gravaa و Pyarra من أربيل. نبني علامات للأغذية والمشروبات، ونبقى حاضرين في طريقة صنع منتجاتها وتوريدها وبيعها.",
    meetBrands: "تعرّف على العلامات",
    franchising: "الامتياز ←",
    quoteEyebrow: "من المؤسس",
    quoteText:
      "تأسست Banzab على قناعة واحدة: سوقنا يستحق معايير أعلى. كل علامة نبنيها تعكس التزامنا بالجودة والانضباط والرؤية بعيدة المدى.",
    quoteAttribution: "Dzhwar Zirary, المؤسس والرئيس التنفيذي",
    stats: [
      { value: "3", label: "علامات" },
      { value: "12", label: "مقهى Smoothie Season، مفتوحاً أو قيد الإنشاء" },
      { value: "8", label: "بلدان نصنّع فيها ونورّد منها" },
      { value: "2018", label: "التأسيس في أربيل" },
    ],
    brandsEyebrow: "العلامات",
    brandsHeading: "ثلاث علامات. معيار واحد.",
    brandsSubtitle:
      "المقهى الذي تأخذ منه السموذي، وحبوب القهوة في ماكينة الإسبريسو فيه، والوجبات الخفيفة على رفّه، كلها من شركة واحدة.",
    viewAllBrands: "عرض كل العلامات",
    footprint: {
      eyebrow: "أين نحن",
      heading: "من أربيل إلى ما بعدها.",
      text: "كل علامات Banzab بدأت في أربيل. ولدى Smoothie Season اليوم 12 مقهى مفتوحاً أو قيد الإنشاء، في أربيل والسليمانية وزاخو.",
      cities: [
        {
          name: "أربيل",
          status: "مدينتنا",
          detail: "سبعة مقاهٍ لـ Smoothie Season: Erbil Avenue · 32 Park · Mass City · Baxtyari · Runaki · Bahrka Rd · 60m Street",
        },
        { name: "السليمانية", status: "قريباً", detail: "أول مقهى لنا هنا قيد الإنشاء." },
        { name: "زاخو", status: "قريباً", detail: "أول مقهى لنا هنا قيد الإنشاء." },
      ],
      seeLocations: "عرض كل المواقع",
    },
    whyBanzabEyebrow: "نهجنا",
    whyBanzabHeading: "كيف نبني.",
    pillars,
    franchise: {
      eyebrow: "الامتياز",
      heading: "Smoothie Season جاهزة لمدن جديدة.",
      text: "لدينا نموذج تشغيل يمكننا تعليمه. أنت تأتي بمعرفة السوق المحلي ورأس المال وفريق حاضر كل يوم. ونحن نأتي بالعلامة والوصفات والتوريد والتدريب. نرحّب بالطلبات من العراق وخارجه.",
      cta: "تعرّف على طريقة العمل",
    },
    story: {
      eyebrow: "قصتنا",
      heading: "تلّة تطلّ على الزاب الكبير.",
      text: "«بان» تعني القمّة. و«زاب» هو الزاب الكبير، النهر الذي يجري أسفل Wsumalian، قرية مؤسسنا في أطراف أربيل. وقد سُمّيت الشركة باسم التلّة المطلّة على ذلك الماء.",
      cta: "اقرأ قصتنا",
    },
    news: { eyebrow: "الأخبار", heading: "آخر أخبار Banzab.", all: "كل الأخبار" },
    partnersHeading: "مؤسسات وشركات قدّمنا لها خدماتنا",
    ctaHeading: "لنتحدّث.",
    ctaDescription: contactLine,
    cta: {
      routes: [
        { title: "الامتياز", text: "افتح Smoothie Season في مدينتك." },
        { title: "الشراكات والتوريد", text: "بِع منتجات Pyarra أو قدّم قهوة Gravaa." },
        { title: "الصحافة والإعلام", text: "قصص ومقابلات ومواد العلامة." },
      ],
    },
  },

  brands: {
    seoTitle: "علاماتنا: Smoothie Season و Gravaa و Pyarra | Banzab Co.",
    seoDescription:
      "تبني Banzab وتدير ثلاث علامات للأغذية والمشروبات من أربيل: مقاهي Smoothie Season، وقهوة وماتشا Gravaa، ووجبات Pyarra الخفيفة المعبّأة.",
    eyebrow: "علاماتنا",
    title1: "ثلاث علامات.",
    title2: "معيار واحد.",
    unavailable: "صفحات علاماتنا غير متاحة الآن. يُرجى المحاولة بعد قليل، أو",
    unavailableLink: "تواصل معنا",
    closingText: "هل تريد بيع منتجاتنا، أو تقديم قهوتنا، أو افتتاح Smoothie Season في مدينتك؟",
    franchising: "الامتياز",
    getInTouch: "تواصل معنا",
    cards: {
      "smoothie-season": {
        label: "سموذي وقهوة ومشروبات بروتين",
        text: "علامة مقاهٍ قامت على السموذي، ومعه القهوة والماتشا ومشروبات البروتين. كل مشروب يُحضَّر عند الطلب.",
      },
      gravaa: {
        label: "قهوة وماتشا",
        text: "علامتنا للقهوة والماتشا. تُحمَّص Signature Crema في إيطاليا وتُقدَّم في كل مقاهي Smoothie Season.",
      },
      pyarra: {
        label: "وجبات خفيفة معبّأة",
        text: "وجبات خفيفة للمقهى والنادي الرياضي وطريق العمل: عشرة ألواح، ونوعان من الغرانولا، وأربع جرعات بحجم 60 مل.",
      },
    },
  },

  newsroom: {
    seoTitle: "الأخبار | Banzab Co.",
    seoDescription:
      "أخبار Banzab Co. وعلاماتها: Smoothie Season و Gravaa و Pyarra. افتتاحات ومنتجات ومستجدات الشركة وجهة الاتصال الصحفي.",
    eyebrow: "أخبار",
    title: "الأخبار",
    intro: "أخبار Banzab Co. وعلاماتها: Smoothie Season و Gravaa و Pyarra.",
    englishNote: "المقالات متاحة بالإنجليزية حالياً.",
    empty: "لا توجد مقالات الآن. يُرجى العودة قريباً.",
    filterLabel: "تصفية المقالات حسب الفئة",
    all: "الكل",
    categories: {
      "Company News": "أخبار الشركة",
      "Brand Updates": "مستجدات العلامات",
      Insights: "رؤى",
      "Press Release": "بيان صحفي",
    },
    pressHeading: "الصحافة والإعلام",
    pressText:
      "للمقابلات ومواد العلامة والأسئلة الصحفية، اكتب لنا. نردّ عادةً خلال ساعتين إلى ثلاث ساعات، من الأحد إلى الخميس.",
    read: "اقرأ المقال",
    watch: "شاهد واقرأ",
    video: "فيديو",
    news: "أخبار",
    months: [
      "كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران",
      "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول",
    ],
  },

  about: {
    seoTitle: "قصتنا | Banzab Co.",
    seoDescription:
      "سُمّيت Banzab باسم تلّة تطلّ على نهر الزاب الكبير قرب أربيل. كيف بدأت الشركة عام 2018، وافتتحت أول مقهى عام 2019، ونمت إلى ثلاث علامات.",
    eyebrow: "قصتنا",
    heading: "تلّة تطلّ على الزاب الكبير.",
    subtitle: "سُمّيت Banzab باسم مكان: تلّة تعلو نهراً، في أطراف أربيل.",
    nameLabel: "الاسم",
    nameTitle: "من أين جاء اسم Banzab.",
    story: [
      "«بان» تعني القمّة. و«زاب» هو الزاب الكبير، النهر الذي يجري أسفل Wsumalian، قرية مؤسسنا في أطراف أربيل. والتلال المطلّة على ذلك الماء تُسمّى Pyarra، وهو الاسم الذي أطلقناه لاحقاً على علامتنا للوجبات الخفيفة.",
      "رمزنا هو تلك التلّة، مرسومةً بخطوط الارتفاع، والنهر يجري عبرها.",
      "بدأت الفكرة عام 2018: تقديم سموذي عالي الجودة يُحضَّر عند الطلب في أربيل. وفي أيار 2019 افتُتح أول مقهى، كشكاً في 32 Park.",
      "وكل ما جاء بعد ذلك، من مقاهٍ جديدة إلى علامات جديدة، سار على الفكرة نفسها: سوقنا يستحق معايير أعلى، ولا بدّ أن يبنيها أحد.",
    ],
    founderLabel: "من المؤسس",
    founderTitle: "المؤسس والرئيس التنفيذي",
    founderQuote: "لم نؤسس Banzab لنلحق بالموضة. أسسناها لنبني شيئاً حقيقياً.",
    valuesEyebrow: "نهجنا",
    approachTitle: "كيف نبني.",
    values: pillars,
    timelineEyebrow: "مسيرتنا",
    journeyTitle: "المسيرة حتى الآن.",
    milestones: [
      { year: "2018", description: "تأسيس Banzab في أربيل، وبداية فكرة Smoothie Season." },
      { year: "2019", description: "افتتاح أول مقهى لـ Smoothie Season في أيار، كشكاً في 32 Park في أربيل." },
      { year: "2022–23", description: "Smoothie Season تصل إلى ستة مقاهٍ في أنحاء أربيل." },
      { year: "2025", description: "انطلاق Pyarra بالألواح والغرانولا. وبدء العمل على المقهى الرئيسي في Erbil Avenue." },
      { year: "2026", description: "انطلاق Gravaa بقهوة Signature Crema والماتشا اليابانية. اثنا عشر مقهى مفتوحاً أو قيد الإنشاء، و Smoothie Season تفتح باب الامتياز أمام الشركاء." },
      { year: "القادم", description: "مقاهي Smoothie Season المقبلة، في السليمانية وزاخو وأربيل." },
    ],
    ctaDescription: "افتح Smoothie Season في مدينتك، أو بِع منتجاتنا، أو قدّم قهوتنا.",
    franchising: "الامتياز",
    getInTouch: "تواصل معنا",
  },

  contact: {
    seoTitle: "اتصل بنا | Banzab Co.",
    seoDescription:
      "تواصل مع Banzab Co. في أربيل عبر واتساب أو البريد الإلكتروني أو النموذج، للامتياز والشراكات والتوريد والتموين والفعاليات والصحافة.",
    eyebrow: "اتصل بنا",
    heading: "لنتحدّث.",
    subtitle: contactLine,
    formEyebrow: "أرسل رسالة",
    formTitle: "اكتب لنا.",
    whatsapp: "واتساب",
    email: "البريد الإلكتروني",
    office: "المكتب الرئيسي",
    location: "القرية الإسبانية، رقم 272، أربيل، إقليم كوردستان، العراق",
    officeHours: "أوقات الدوام",
    hours: "من الأحد إلى الخميس، من 9 صباحاً إلى 5 مساءً",
    about: "ما موضوع رسالتك؟",
    selectType: "اختر النوع...",
    types: ["الامتياز", "الشراكات والتوريد", "التموين والفعاليات", "الصحافة والإعلام", "استفسار عام"],
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    phone: "الهاتف",
    company: "الشركة",
    optional: "(اختياري)",
    subject: "الموضوع",
    subjectPlaceholder: "بضع كلمات عن الموضوع",
    message: "الرسالة",
    messagePlaceholder: "أخبرنا المزيد",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    successMessage: "شكراً لك. وصلتنا رسالتك، ونردّ عادةً خلال ساعتين إلى ثلاث ساعات في أوقات الدوام.",
    failed: "تعذّر إرسال رسالتك من هذه الصفحة. لم يضع شيء: أرسلها بنقرة واحدة من هنا.",
    sendWhatsapp: "أرسل عبر واتساب",
    sendEmail: "أرسل بالبريد الإلكتروني",
    closingText: "تبحث عن مقهى أو منتج أو امتياز؟",
    ourBrands: "علاماتنا",
    franchising: "الامتياز",
  },

  error: {
    missingEyebrow: "خطأ 404 · الصفحة غير موجودة",
    missingTitle: "هذه الصفحة خارج الخريطة.",
    missingIntro: "ربما تغيّر العنوان أو نُقلت الصفحة. هذه الطرق توصلك إلى وجهة:",
    failEyebrow: "حدث خطأ ما",
    failTitle: "لم تُحمَّل هذه الصفحة.",
    failIntro: "يُرجى المحاولة بعد قليل. هذه الطرق ما زالت تعمل:",
    links: [
      { label: "الرئيسية", text: "ما هي Banzab ولمن هي." },
      { label: "علاماتنا", text: "Smoothie Season و Gravaa و Pyarra." },
      { label: "الامتياز", text: "افتح Smoothie Season في مدينتك." },
      { label: "اتصل بنا", text: "واتساب والبريد الإلكتروني ومكتبنا." },
    ],
  },
};
