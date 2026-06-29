const acBrands = [
  { name: 'مجیک 🌡️', url: '/magic-service/air-conditioner/', models: 'MSP-12H · MSP-18H · MSP-24H', primary: true },
  { name: 'گری', url: '/brands/gree/air-conditioner/', models: 'Cavo · Lomo · Pular' },
  { name: 'حایر', url: '/brands/haier/air-conditioner/', models: 'HSU-09HEA · Coral' },
  { name: 'اسنوا', url: '/brands/snowa/air-conditioner/', models: 'SH-12H · SH-18H' },
  { name: 'سامسونگ', url: '/samsung-service/air-conditioner/', models: 'Wind-Free · AR12T' },
  { name: 'پارس‌خزر', url: '/pkhazar-service/air-conditioner/', models: 'PAC-18A · PAC-24A' },
  { name: 'آبسال', url: '/brands/absal/air-conditioner/', models: 'AC-24 · AC-30' },
  { name: 'ال‌جی', url: '/lg-service/air-conditioner/', models: 'S4-W12JAXD · ARTCOOL' },
];

const blogPosts = [
  { num: '۱', title: 'چرا کولر گازی سرد نمی‌کند؟ ۱۲ دلیل اصلی در تابستان ۱۴۰۵', type: 'عیب‌یابی', color: 'coral', href: '#article-ac-not-starting' },
  { num: '۲', title: 'شارژ گاز کولر گازی اسپلیت — قیمت و زمان لازم', type: 'قیمت', color: 'yellow', href: '#article-ac-gas-charge' },
  { num: '۳', title: 'ارور E1 و E5 کولر گازی مجیک — علت و راه‌حل', type: 'کد خطا', color: 'teal', href: '#article-magic-fridge-errors' },
  { num: '۴', title: 'سرویس سالانه اسپلیت — چه زمانی و چرا ضروری است؟', type: 'راهنما', color: 'orange', href: '#blog' },
];

export default function ACSummerSpotlight() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Hot Summer Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-coral-500/10 via-[#1A2E3D] to-orange-500/5" />
      
      {/* Animated Heat Waves */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-coral-500/20 to-transparent animate-pulse" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-orange-500/10 to-transparent" />
      </div>

      {/* Sun Decoration */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400/30 to-orange-500/20 blur-2xl animate-pulse" />
      <div className="absolute top-20 left-20 text-6xl animate-bounce-gentle opacity-20">☀️</div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Summer Card */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-coral-500/15 via-orange-500/10 to-yellow-500/5 border border-coral-500/30 p-8 md:p-12 mb-12">
          {/* Large Background Emoji */}
          <div className="absolute left-10 top-1/2 -translate-y-1/2 text-[150px] opacity-10 animate-float">
            🌡️
          </div>

          <div className="relative">
            {/* Summer Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-500/20 border border-coral-500/40 mb-6">
              <span className="animate-pulse">☀️</span>
              <span className="text-coral-400 text-sm font-bold">اولویت فوری — تابستان ۱۴۰۵</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              تمرکز تابستانی — <span className="text-gradient-warm">کولر گازی و اسپلیت</span>
            </h2>

            <p className="text-white/60 max-w-2xl mb-8">
              در تابستان، جستجوی «تعمیر کولر گازی» ۳ تا ۵ برابر ماه‌های عادی افزایش می‌یابد. 
              تکنسین‌های متخصص ما آماده سرویس و تعمیر فوری کولر شما هستند.
            </p>

            {/* AC Brands Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {acBrands.map((brand, i) => (
                <a
                  key={i}
                  href={brand.url}
                  className={`group p-4 rounded-xl text-center transition-all ${
                    brand.primary
                      ? 'bg-coral-500/20 border-2 border-coral-500/50 hover:border-coral-400'
                      : 'bg-white/5 border border-coral-500/20 hover:border-coral-500/50 hover:bg-coral-500/10'
                  }`}
                >
                  <div className="font-bold text-white group-hover:text-coral-300 transition-colors">
                    {brand.name}
                  </div>
                  <div className="text-[10px] text-coral-400/80 font-mono mt-1 truncate">
                    {brand.url}
                  </div>
                  <div className="text-[10px] text-white/30 mt-2">
                    {brand.models}
                  </div>
                </a>
              ))}
            </div>

            {/* Emergency CTA */}
            <div className="flex flex-wrap gap-4">
              <a href="#home" className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-coral-500 to-orange-500 text-white font-bold shadow-lg shadow-coral-500/30 hover:shadow-coral-500/50 hover:scale-105 transition-all">
                <span className="text-2xl">❄️</span>
                <span>درخواست تعمیر کولر گازی</span>
              </a>
              <a
                href="tel:+982112345678"
                className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-all"
              >
                <span className="animate-bounce">📞</span>
                <span>خط اضطراری تابستانی</span>
              </a>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span>📝</span>
            بلاگ‌های فوری کولر گازی
            <span className="text-xs text-coral-400 bg-coral-500/20 px-2 py-1 rounded-full">منتشر اول</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            {blogPosts.map((post, i) => (
              <a
                key={i}
                href={post.href}
                className="group flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-teal-500/30 hover:bg-teal-500/5 transition-all"
              >
                <span className="text-teal-400 font-bold text-lg">{post.num}</span>
                <div className="flex-1">
                  <div className="text-sm text-white/80 group-hover:text-white transition-colors mb-2">
                    {post.title}
                  </div>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    post.color === 'coral' ? 'bg-coral-500/20 text-coral-400' :
                    post.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
                    post.color === 'teal' ? 'bg-teal-500/20 text-teal-400' :
                    'bg-orange-500/20 text-orange-400'
                  }`}>
                    {post.type}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
