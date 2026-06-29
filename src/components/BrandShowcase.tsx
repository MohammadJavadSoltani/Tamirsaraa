const brands = [
  {
    name: 'نمایندگی مجیک',
    nameEn: 'MAGIC',
    slug: 'magic-service',
    badge: '⭐ نمایندگی رسمی',
    color: 'teal',
    desc: 'نمایندگی رسمی و مجاز تعمیرات مجیک با بیش از ۱۵ سال تجربه',
    appliances: ['یخچال', 'لباسشویی', 'ظرفشویی', 'کولر گازی', 'آبسردکن'],
    primary: true,
  },
  {
    name: 'نمایندگی سامسونگ',
    nameEn: 'SAMSUNG',
    slug: 'samsung-service',
    badge: '🔵 مجاز سامسونگ',
    color: 'blue',
    desc: 'تعمیر تخصصی تمام محصولات سامسونگ با قطعات اصلی',
    appliances: ['یخچال ساید', 'لباسشویی', 'ماکروفر', 'کولر'],
  },
  {
    name: 'نمایندگی ال‌جی',
    nameEn: 'LG',
    slug: 'lg-service',
    badge: '🔴 مجاز ال‌جی',
    color: 'red',
    desc: 'سرویس و تعمیر محصولات ال‌جی با گارانتی کتبی',
    appliances: ['یخچال', 'لباسشویی', 'ظرفشویی', 'تلویزیون'],
  },
  {
    name: 'نمایندگی پارس‌خزر',
    nameEn: 'PARS KHAZAR',
    slug: 'pkhazar-service',
    badge: '🟣 مجاز پارس‌خزر',
    color: 'purple',
    desc: 'تعمیر لوازم خانگی پارس‌خزر در سراسر تهران',
    appliances: ['یخچال', 'لباسشویی', 'کولر', 'پلوپز'],
  },
];

export default function BrandShowcase() {
  return (
    <section id="brands" className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] to-[#0F2535]" />
      
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-coral-500/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-6">
            <span className="text-yellow-400">🏆</span>
            <span className="text-yellow-400 text-sm font-medium">نمایندگی‌های رسمی</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            نمایندگی رسمی <span className="text-gradient-warm">برندهای معتبر</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            تعمیر سرا نمایندگی رسمی و مجاز بزرگ‌ترین برندهای لوازم خانگی در ایران
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {brands.map((brand, i) => (
            <a
              key={i}
              href={`/${brand.slug}/`}
              className={`group relative p-6 rounded-3xl transition-all duration-500 ${
                brand.primary
                  ? 'md:col-span-2 bg-gradient-to-br from-teal-500/10 via-teal-600/5 to-transparent border-2 border-teal-500/30 hover:border-teal-500/60 hover:shadow-2xl hover:shadow-teal-500/20'
                  : 'bg-white/[0.03] border border-white/10 hover:border-white/30 hover:bg-white/[0.06]'
              }`}
            >
              {/* Primary Brand Special Effects */}
              {brand.primary && (
                <>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/20 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-coral-500/10 rounded-full blur-2xl" />
                </>
              )}

              <div className={`relative ${brand.primary ? 'md:flex items-start gap-8' : ''}`}>
                {/* Badge */}
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4 ${
                  brand.primary
                    ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30'
                    : 'bg-white/10 text-white/70'
                }`}>
                  {brand.badge}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className={`text-xl font-bold ${brand.primary ? 'text-white text-2xl' : 'text-white/90'}`}>
                      {brand.name}
                    </h3>
                    <span className="text-xs text-white/30 font-mono">{brand.nameEn}</span>
                  </div>

                  <p className={`text-sm mb-4 ${brand.primary ? 'text-white/60' : 'text-white/40'}`}>
                    {brand.desc}
                  </p>

                  {/* Appliances Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {brand.appliances.map((appliance, j) => (
                      <span
                        key={j}
                        className={`px-3 py-1 rounded-full text-xs ${
                          brand.primary
                            ? 'bg-teal-500/20 text-teal-400'
                            : 'bg-white/5 text-white/50'
                        }`}
                      >
                        {appliance}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className={`inline-flex items-center gap-2 text-sm font-medium transition-all ${
                    brand.primary
                      ? 'text-teal-400 group-hover:text-teal-300'
                      : 'text-white/50 group-hover:text-white'
                  }`}>
                    <span>مشاهده خدمات</span>
                    <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
                  </div>
                </div>

                {/* URL Badge */}
                <div className={`absolute ${brand.primary ? 'top-6 left-6' : 'bottom-4 left-4'}`}>
                  <span className="px-3 py-1 rounded-lg bg-black/30 text-[10px] font-mono text-teal-400/70">
                    /{brand.slug}/
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
