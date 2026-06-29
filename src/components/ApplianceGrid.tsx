const appliances = [
  { 
    icon: '🧊', 
    name: 'یخچال فریزر', 
    slug: 'refrigerator',
    desc: 'تعمیر تمام مدل‌ها',
    brands: 'مجیک، سامسونگ، ال‌جی، بوش'
  },
  { 
    icon: '🌀', 
    name: 'ماشین لباسشویی', 
    slug: 'washing-machine',
    desc: 'درب از جلو و بالا',
    brands: 'مجیک، سامسونگ، ال‌جی'
  },
  { 
    icon: '🍽️', 
    name: 'ماشین ظرفشویی', 
    slug: 'dishwasher',
    desc: 'رومیزی و ایستاده',
    brands: 'بوش، سامسونگ، مجیک'
  },
  { 
    icon: '❄️', 
    name: 'کولر گازی', 
    slug: 'air-conditioner',
    desc: 'اسپلیت و پنجره‌ای',
    brands: 'مجیک، گری، حایر، اسنوا',
    hot: true
  },
  { 
    icon: '🌡️', 
    name: 'ساید بای ساید', 
    slug: 'side-by-side',
    desc: 'یخچال‌های ساید',
    brands: 'سامسونگ، ال‌جی، مجیک'
  },
  { 
    icon: '💧', 
    name: 'آبسردکن', 
    slug: 'water-dispenser',
    desc: 'رومیزی و ایستاده',
    brands: 'مجیک، گلسان'
  },
  { 
    icon: '📺', 
    name: 'مایکروفر', 
    slug: 'microwave',
    desc: 'سولو و کانوکشن',
    brands: 'سامسونگ، ال‌جی، مجیک'
  },
  { 
    icon: '🌪️', 
    name: 'جاروبرقی', 
    slug: 'vacuum-cleaner',
    desc: 'سنتی و رباتیک',
    brands: 'بوش، فیلیپس، مجیک'
  },
  { 
    icon: '🧺', 
    name: 'خشک‌کن', 
    slug: 'dryer',
    desc: 'لباس و ظرف',
    brands: 'سامسونگ، بوش'
  },
  { 
    icon: '🔥', 
    name: 'اجاق گاز', 
    slug: 'stove',
    desc: 'رومیزی و توکار',
    brands: 'اخوان، استیل البرز'
  },
];

export default function ApplianceGrid() {
  return (
    <section id="services" className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] via-[#112733] to-[#0D1F2D]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-40 h-40 border border-teal-500/10 rounded-full animate-spin-slow" />
      <div className="absolute bottom-20 left-10 w-60 h-60 border border-coral-500/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-teal-400" />
            <span className="text-teal-400 text-sm font-medium">خدمات تعمیر</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            تعمیر انواع <span className="text-gradient-teal">لوازم خانگی</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            تیم متخصص تعمیر سرا آماده ارائه خدمات تعمیر تمامی لوازم خانگی در محل شما است
          </p>
        </div>

        {/* Appliance Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {appliances.map((appliance, i) => (
            <a
              key={i}
              href={`/repair/${appliance.slug}/`}
              className={`group relative p-5 rounded-2xl bg-white/[0.03] border transition-all duration-300 hover:scale-105 ${
                appliance.hot
                  ? 'border-coral-500/40 hover:border-coral-500 hover:bg-coral-500/10 hover:shadow-lg hover:shadow-coral-500/20'
                  : 'border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 hover:shadow-lg hover:shadow-teal-500/20'
              }`}
            >
              {/* Hot Badge */}
              {appliance.hot && (
                <div className="absolute -top-2 -left-2 px-3 py-1 rounded-full bg-gradient-to-r from-coral-500 to-orange-500 text-white text-xs font-bold shadow-lg shadow-coral-500/30 flex items-center gap-1">
                  <span className="animate-pulse">☀️</span>
                  تابستانی
                </div>
              )}

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-all group-hover:scale-110 ${
                appliance.hot
                  ? 'bg-gradient-to-br from-coral-500/20 to-orange-500/20'
                  : 'bg-gradient-to-br from-teal-500/20 to-teal-600/20'
              }`}>
                {appliance.icon}
              </div>

              {/* Content */}
              <h3 className="text-base font-bold text-white mb-1 group-hover:text-teal-400 transition-colors">
                {appliance.name}
              </h3>
              <p className="text-xs text-white/40 mb-2">{appliance.desc}</p>
              <p className="text-[10px] text-teal-400/70 truncate">{appliance.brands}</p>

              {/* Arrow */}
              <div className="absolute bottom-4 left-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                <span className="text-teal-400">←</span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-bold shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 transition-all">
            <span>مشاهده همه خدمات</span>
            <span>←</span>
          </button>
        </div>
      </div>
    </section>
  );
}
