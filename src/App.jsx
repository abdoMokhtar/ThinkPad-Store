import { useState } from 'react'

function App() {
  const [language, setLanguage] = useState('ar')

  const translations = {
    ar: {
      nav: {
        home: 'الرئيسية',
        models: 'الموديلات',
        features: 'المميزات',
        contact: 'تواصل',
        cta: 'اطلب استشارة مجانية',
      },
      hero: {
        tag: 'Thinkpad • أسود • رمادي غامق • أبيض',
        title: 'لابتوبات',
        titleHighlight: 'ThinkPad',
        titleEnd: 'بألوان فاخرة',
        description:
          'اختر لابتوبك المثالي من سلسلة ThinkPad بألوان الأسود الكربوني، الرمادي الغامق، والأبيض الماسي. تصميم أنيق وأداء يعتمد عليه.',
        explore: 'استكشف الموديلات',
        why: 'لماذا ThinkPad ؟',
        shipping: 'شحن خلال ٢٤-٤٨ ساعة داخل مصر',
        warranty: 'ضمان حقيقي حتى ١٢ شهر',
      },
      models: {
        sectionTag: 'MODELS',
        title: 'اختار اللون اللي يعبر عن شخصيتك',
        subtitle:
          'كل موديل مختار بعناية ليوفر لك مزيج مثالي بين الأداء، الوزن، وجودة الصناعة.',
        priceNote: 'الأسعار تقريبية وقابلة للتغيير حسب حالة الجهاز والمواصفات.',
        price: 'السعر',
        order: 'اطلب الآن',
        priceIncludes:
          'السعر يشمل شاحن أصلي، فحص شامل للجهاز، وتنصيب نظام تشغيل مع تهيئة للعمل.',
      },
      features: {
        sectionTag: 'WHY THINKPAD',
        title: 'تجربة عمل مستقرة وراقية لكل يوم',
        description:
          'نعتمد فقط على لابتوبات ThinkPad المميزة بتحمل الاستخدام القوي، لوحة مفاتيح مريحة جداً، وتصميم عملي يناسب العمل لساعات طويلة.',
        perfectFor: 'PERFECT FOR',
        perfectForTitle: 'مناسب جداً لـ:',
        perfectForDesc:
          'كل لابتوب يتم تجهيزه ليكون جاهز للشغل مباشرة من أول دقيقة، بدون خطوات معقدة أو إعدادات مزعجة.',
        feature1Title: 'اختبار وتهيئة احترافية',
        feature1Desc:
          'فحص هاردوير كامل، تحديث تعريفات، وتنصيب ويندوز أو لينكس حسب طلبك مع أهم البرامج الأساسية.',
        feature2Title: 'دعم ما بعد البيع',
        feature2Desc:
          'متابعة معك بعد الاستلام، مساعدة في ضبط بيئة العمل، ودعم فني عبر الواتساب أو مكالمة.',
        feature3Title: 'ضمان مكتوب وواضح',
        feature3Desc:
          'ضمان يصل إلى ١٢ شهراً ضد عيوب الصناعة، مع عقد ضمان موضح فيه كل التفاصيل.',
        feature4Title: 'خيارات دفع مرنة',
        feature4Desc:
          'تحويل بنكي، فودافون كاش، أو دفع عند الاستلام داخل بعض المدن (حسب التوفر).',
        list1: 'المبرمجين ومطوري الويب والبرمجيات.',
        list2: 'أصحاب الأعمال، صناع المحتوى، وأصحاب البيزنس الأونلاين.',
        list3: 'الطلاب في كليات الهندسة، علوم الحاسب، والتجارة.',
      },
      contact: {
        sectionTag: 'GET YOUR THINKPAD',
        title: 'احجز استشارتك المجانية وحدد لابتوبك المناسب',
        description:
          'اكتب متطلبات شغلك، ميزانيتك التقريبية، وهنرجع لك باقتراحات جاهزة من موديلات ThinkPad بأفضل قيمة مقابل السعر.',
        need: 'نحتاج منك:',
        need1: 'مجال استخدامك الأساسي (برمجة، جرافيك، إدارة أعمال، ...).',
        need2: 'البرامج الأساسية اللي تستخدمها يومياً.',
        need3: 'الميزانية التقريبية وحدك الأدنى والأقصى.',
        name: 'الاسم الكامل',
        namePlaceholder: 'مثال: أحمد محمد',
        whatsapp: 'رقم الواتساب',
        whatsappPlaceholder: 'مثال: 01xxxxxxxxx',
        usage: 'استخدم اللابتوب في إيه بالظبط؟',
        usagePlaceholder:
          'اكتب باختصار: برمجة ويب، مونتاج، أوفيس، إدارة متجر إلكتروني، ... إلخ',
        budget: 'ميزانيتك التقريبية',
        budgetPlaceholder: 'مثال: من ٣٥ لـ ٥٠ ألف ج.م',
        submit: 'ابعت استفسارك الآن',
        submitNote:
          'فور ما تبعت البيانات، فريقنا هيراجع احتياجك ويرشح لك أفضل موديلات متاحة حالياً مع الأسعار وتفاصيل الشحن.',
      },
      footer: {
        rights: '© {year} Thinkpad Studio — جميع الحقوق محفوظة.',
        ready: 'جاهز للنشر على GitHub Pages أو أي استضافة تدعم تطبيقات React.',
      },
    },
    en: {
      nav: {
        home: 'Home',
        models: 'Models',
        features: 'Features',
        contact: 'Contact',
        cta: 'Free Consultation',
      },
      hero: {
        tag: 'Thinkpad • Black • Dark Gray • White',
        title: 'Premium',
        titleHighlight: 'ThinkPad',
        titleEnd: 'Laptops',
        description:
          'Choose your perfect laptop from the ThinkPad series in Carbon Black, Dark Gray, and Diamond White. Elegant design and reliable performance.',
        explore: 'Explore Models',
        why: 'Why ThinkPad?',
        shipping: 'Shipping within 24-48 hours in Egypt',
        warranty: 'Real warranty up to 12 months',
      },
      models: {
        sectionTag: 'MODELS',
        title: 'Choose the color that expresses your personality',
        subtitle:
          'Each model is carefully selected to provide you with the perfect balance of performance, weight, and build quality.',
        priceNote:
          'Prices are approximate and subject to change based on device condition and specifications.',
        price: 'Price',
        order: 'Order Now',
        priceIncludes:
          'Price includes original charger, comprehensive device inspection, and OS installation with work-ready setup.',
      },
      features: {
        sectionTag: 'WHY THINKPAD',
        title: 'Stable and elegant work experience every day',
        description:
          'We only rely on ThinkPad laptops known for their durability, extremely comfortable keyboard, and practical design suitable for long working hours.',
        perfectFor: 'PERFECT FOR',
        perfectForTitle: 'Perfect for:',
        perfectForDesc:
          'Every laptop is prepared to be work-ready from the first minute, without complicated steps or annoying settings.',
        feature1Title: 'Professional testing and setup',
        feature1Desc:
          'Complete hardware inspection, driver updates, and Windows or Linux installation per your request with essential software.',
        feature2Title: 'After-sales support',
        feature2Desc:
          'Follow-up after delivery, help setting up your work environment, and technical support via WhatsApp or call.',
        feature3Title: 'Written and clear warranty',
        feature3Desc:
          'Warranty up to 12 months against manufacturing defects, with a detailed warranty contract.',
        feature4Title: 'Flexible payment options',
        feature4Desc:
          'Bank transfer, Vodafone Cash, or cash on delivery in some cities (subject to availability).',
        list1: 'Programmers and web/software developers.',
        list2: 'Business owners, content creators, and online business owners.',
        list3: 'Students in engineering, computer science, and commerce colleges.',
      },
      contact: {
        sectionTag: 'GET YOUR THINKPAD',
        title: 'Book your free consultation and choose your perfect laptop',
        description:
          'Write your work requirements and approximate budget, and we will return with ready suggestions from ThinkPad models with the best value for money.',
        need: 'We need from you:',
        need1: 'Your main field of use (programming, graphics, business management, ...).',
        need2: 'Essential software you use daily.',
        need3: 'Your approximate budget range (minimum and maximum).',
        name: 'Full Name',
        namePlaceholder: 'Example: Ahmed Mohamed',
        whatsapp: 'WhatsApp Number',
        whatsappPlaceholder: 'Example: 01xxxxxxxxx',
        usage: 'What will you use the laptop for?',
        usagePlaceholder:
          'Briefly write: web development, video editing, office work, e-commerce management, etc.',
        budget: 'Your Approximate Budget',
        budgetPlaceholder: 'Example: 35,000 to 50,000 EGP',
        submit: 'Send Your Inquiry Now',
        submitNote:
          'As soon as you send the data, our team will review your needs and recommend the best available models with prices and shipping details.',
      },
      footer: {
        rights: '© {year} Thinkpad Studio — All rights reserved.',
        ready: 'Ready to deploy on GitHub Pages or any hosting that supports React applications.',
      },
    },
  }

  const t = translations[language]
  const isRTL = language === 'ar'

  const laptops = [
    {
      name: 'ThinkPad X1 Carbon',
      nameEn: 'ThinkPad X1 Carbon',
      color: 'أسود كربوني',
      colorEn: 'Carbon Black',
      colorClass: 'from-neutral-900 via-black to-neutral-800',
      price: '55,000 ج.م',
      priceEn: '55,000 EGP',
      spec: 'i7 • 32GB RAM • 1TB SSD • OLED 2K',
      tag: 'الأكثر مبيعًا',
      tagEn: 'Best Seller',
      image:
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=80',
    },
    {
      name: 'ThinkPad X1 Nano',
      nameEn: 'ThinkPad X1 Nano',
      color: 'رمادي غامق',
      colorEn: 'Dark Gray',
      colorClass: 'from-neutral-800 via-neutral-900 to-gray-700',
      price: '49,000 ج.م',
      priceEn: '49,000 EGP',
      spec: 'i5 • 16GB RAM • 512GB SSD • 2K',
      tag: 'خفيف جداً',
      tagEn: 'Ultra Light',
      image:
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&auto=format&fit=crop&q=80',
    },
    {
      name: 'ThinkPad Z13',
      nameEn: 'ThinkPad Z13',
      color: 'أبيض ماسي',
      colorEn: 'Diamond White',
      colorClass: 'from-zinc-50 via-white to-slate-200',
      price: '59,000 ج.م',
      priceEn: '59,000 EGP',
      spec: 'Ryzen 7 • 32GB RAM • 1TB SSD • OLED',
      tag: 'إصدار حصري',
      tagEn: 'Exclusive',
      image:
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    },
  ]

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-neutral-900 text-white font-sans"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/5 bg-black/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-500/40" />
            <div>
              <p className="text-xs font-light uppercase tracking-[0.25em] text-neutral-400">
                Thinkpad Studio
              </p>
              <p className="text-sm font-semibold tracking-wide">
                Premium Laptops
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-8 text-sm text-neutral-300 md:flex">
            <a href="#hero" className="hover:text-white transition-colors">
              {t.nav.home}
            </a>
            <a href="#models" className="hover:text-white transition-colors">
              {t.nav.models}
            </a>
            <a href="#features" className="hover:text-white transition-colors">
              {t.nav.features}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {t.nav.contact}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-neutral-200 transition hover:bg-white/10 hover:border-white/30"
            >
              {language === 'ar' ? 'EN' : 'AR'}
            </button>
            <a
              href="#contact"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-lg shadow-white/30 transition hover:bg-neutral-100"
            >
              {t.nav.cta}
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section
          id="hero"
          className="flex flex-col items-center gap-12 py-12 sm:py-16 lg:flex-row lg:py-20"
        >
          {/* Text */}
          <div
            className={`order-2 space-y-6 text-center lg:order-1 lg:w-1/2 ${
              isRTL ? 'lg:text-right' : 'lg:text-left'
            }`}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-neutral-300">
              {t.hero.tag}
            </p>
            <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              {t.hero.title}{' '}
              <span className="bg-gradient-to-r from-white via-neutral-100 to-red-400 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>{' '}
              {t.hero.titleEnd}
            </h1>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
              {t.hero.description}
            </p>
            <div
              className={`flex flex-col items-center gap-3 sm:flex-row ${
                isRTL
                  ? 'sm:justify-center lg:justify-end'
                  : 'sm:justify-center lg:justify-start'
              }`}
            >
              <a
                href="#models"
                className="w-full rounded-full bg-white px-6 py-2.5 text-center text-sm font-semibold text-black shadow-lg shadow-white/40 transition hover:bg-neutral-100 sm:w-auto"
              >
                {t.hero.explore}
              </a>
              <a
                href="#features"
                className="w-full rounded-full border border-white/15 bg-black/40 px-6 py-2.5 text-center text-sm font-medium text-neutral-100 backdrop-blur-sm transition hover:border-white/30 sm:w-auto"
              >
                {t.hero.why}
              </a>
            </div>
            <div
              className={`flex flex-wrap justify-center gap-6 text-[11px] text-neutral-400 ${
                isRTL ? 'lg:justify-end' : 'lg:justify-start'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t.hero.shipping}
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {t.hero.warranty}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:w-1/2">
            <div className="relative aspect-[4/3] w-full max-w-md">
              {/* خلفية */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-red-900/80 via-black to-neutral-900 shadow-[0_40px_120px_rgba(0,0,0,0.9)]" />

              {/* هالة مضيئة */}
              <div className="absolute inset-10 -z-10 rounded-[2rem] bg-gradient-to-tr from-red-500/40 via-white/5 to-transparent blur-3xl" />

              {/* اللابتوب */}
              <div className="relative flex h-full items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&auto=format&fit=crop&q=80"
                  alt="ThinkPad floating laptop"
                  className="pointer-events-none max-h-full max-w-full -rotate-8 drop-shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
                  loading="lazy"
                />

                {/* بطاقة صغيرة */}
                <div
                  className={`absolute -bottom-4 w-40 rounded-2xl border border-white/10 bg-black/70 p-3 text-[11px] text-neutral-200 shadow-xl backdrop-blur-xl sm:w-44 ${
                    isRTL ? 'right-3' : 'left-3'
                  }`}
                >
                  <p className="font-semibold text-white">ThinkPad X1 Carbon</p>
                  <p className="mt-1 text-[10px] text-neutral-400">
                    {language === 'ar'
                      ? 'شاشة ١٤" OLED • وزن ١.١ كجم'
                      : '14" OLED Display • 1.1kg Weight'}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                      {language === 'ar' ? 'جاهز للشحن' : 'Ready to Ship'}
                    </span>
                    <span className="text-[11px] font-semibold text-white">
                      {language === 'ar' ? '55,000 ج.م' : '55,000 EGP'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Models */}
        <section id="models" className="space-y-8 py-10 sm:py-14">
          <div
            className={`flex flex-col gap-3 text-center lg:flex-row lg:items-end lg:justify-between ${
              isRTL ? 'lg:text-right' : 'lg:text-left'
            }`}
          >
            <div
              className={`space-y-2 text-center ${
                isRTL ? 'lg:text-right' : 'lg:text-left'
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-400">
                {t.models.sectionTag}
              </p>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                {t.models.title}
              </h2>
              <p className="text-sm text-neutral-300 sm:text-[15px]">
                {t.models.subtitle}
              </p>
            </div>
            <p className="text-xs text-neutral-400">
              {t.models.priceNote}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {laptops.map((laptop) => (
              <article
                key={laptop.name}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 via-white/0 to-white/5 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.6)] transition hover:-translate-y-1.5 hover:border-white/15 hover:shadow-[0_32px_100px_rgba(0,0,0,0.9)] sm:p-5"
              >
                <div
                  className={`relative mb-4 h-48 overflow-hidden rounded-2xl bg-gradient-to-br ${laptop.colorClass}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.16),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(0,0,0,0.7),transparent_55%)]" />
                  <img
                    src={laptop.image}
                    alt={language === 'ar' ? laptop.name : laptop.nameEn}
                    className="relative z-10 mx-auto mt-6 h-32 w-auto -rotate-6 object-contain drop-shadow-[0_24px_80px_rgba(0,0,0,0.9)] transition duration-500 group-hover:-translate-y-1 group-hover:rotate-0"
                    loading="lazy"
                  />
                  <div
                    className={`absolute top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-neutral-100 backdrop-blur ${
                      isRTL ? 'left-3' : 'right-3'
                    }`}
                  >
                    {language === 'ar' ? laptop.color : laptop.colorEn}
                  </div>
                  <div
                    className={`absolute bottom-3 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur ${
                      isRTL ? 'right-3' : 'left-3'
                    }`}
                  >
                    {language === 'ar' ? laptop.tag : laptop.tagEn}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-[17px] font-semibold">
                    {language === 'ar' ? laptop.name : laptop.nameEn}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
                    BUSINESS · ULTRA PREMIUM
                  </p>
                  <p className="text-sm text-neutral-300">{laptop.spec}</p>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm">
                  <div className="space-y-0.5">
                    <p className="text-[11px] text-neutral-400">{t.models.price}</p>
                    <p className="text-base font-semibold text-white">
                      {language === 'ar' ? laptop.price : laptop.priceEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-md shadow-white/40 transition hover:bg-neutral-100"
                  >
                    {t.models.order}
                  </button>
                </div>

                <p className="mt-3 text-[11px] text-neutral-400">
                  {t.models.priceIncludes}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="grid gap-10 border-y border-white/5 py-12 sm:py-16 lg:grid-cols-[1.2fr,1fr]"
        >
          <div
            className={`space-y-5 ${isRTL ? 'text-right' : 'text-left'}`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-400">
              {t.features.sectionTag}
            </p>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              {t.features.title}
            </h2>
            <p className="text-sm text-neutral-300 sm:text-[15px]">
              {t.features.description}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="text-xs font-semibold text-neutral-300">
                  {t.features.feature1Title}
                </p>
                <p className="mt-1.5 text-[13px] text-neutral-300">
                  {t.features.feature1Desc}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="text-xs font-semibold text-neutral-300">
                  {t.features.feature2Title}
                </p>
                <p className="mt-1.5 text-[13px] text-neutral-300">
                  {t.features.feature2Desc}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="text-xs font-semibold text-neutral-300">
                  {t.features.feature3Title}
                </p>
                <p className="mt-1.5 text-[13px] text-neutral-300">
                  {t.features.feature3Desc}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="text-xs font-semibold text-neutral-300">
                  {t.features.feature4Title}
                </p>
                <p className="mt-1.5 text-[13px] text-neutral-300">
                  {t.features.feature4Desc}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`space-y-4 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 via-black/40 to-neutral-950 p-5 text-sm shadow-[0_28px_100px_rgba(0,0,0,0.9)] sm:p-6 ${
              isRTL ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-400">
              {t.features.perfectFor}
            </p>
            <div className="space-y-3 text-[13px] text-neutral-200">
              <p>{t.features.perfectForTitle}</p>
              <ul
                className={`list-disc space-y-1.5 ${
                  isRTL ? 'pr-4' : 'pl-4'
                }`}
              >
                <li>{t.features.list1}</li>
                <li>{t.features.list2}</li>
                <li>{t.features.list3}</li>
              </ul>
              <p className="mt-3 text-[12px] text-neutral-400">
                {t.features.perfectForDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Contact / CTA */}
        <section
          id="contact"
          className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr,1fr]"
        >
          <div
            className={`space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-400">
              {t.contact.sectionTag}
            </p>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              {t.contact.title}
            </h2>
            <p className="text-sm text-neutral-300 sm:text-[15px]">
              {t.contact.description}
            </p>
            <div className="space-y-2 text-sm text-neutral-300">
              <p>{t.contact.need}</p>
              <ul
                className={`list-disc space-y-1.5 text-[13px] ${
                  isRTL ? 'pr-4' : 'pl-4'
                }`}
              >
                <li>{t.contact.need1}</li>
                <li>{t.contact.need2}</li>
                <li>{t.contact.need3}</li>
              </ul>
            </div>
          </div>

          <form className="space-y-4 rounded-3xl border border-white/5 bg-black/60 p-5 text-sm shadow-[0_24px_80px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="block text-[12px] font-medium text-neutral-200"
                >
                  {t.contact.name}
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="whatsapp"
                  className="block text-[12px] font-medium text-neutral-200"
                >
                  {t.contact.whatsapp}
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  placeholder={t.contact.whatsappPlaceholder}
                  className="w-full rounded-2xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="usage"
                className="block text-[12px] font-medium text-neutral-200"
              >
                {t.contact.usage}
              </label>
              <textarea
                id="usage"
                rows={3}
                placeholder={t.contact.usagePlaceholder}
                className="w-full rounded-2xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="budget"
                className="block text-[12px] font-medium text-neutral-200"
              >
                {t.contact.budget}
              </label>
              <input
                id="budget"
                type="text"
                placeholder={t.contact.budgetPlaceholder}
                className="w-full rounded-2xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-white/40"
              />
            </div>

            <button
              type="button"
              className="mt-2 w-full rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-lg shadow-white/40 transition hover:bg-neutral-100"
            >
              {t.contact.submit}
            </button>

            <p className="text-[11px] text-neutral-500">
              {t.contact.submitNote}
            </p>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/80 py-5 text-[11px] text-neutral-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            {t.footer.rights.replace('{year}', new Date().getFullYear())}
          </p>
          <p className="text-[10px]">{t.footer.ready}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
