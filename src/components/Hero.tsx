import { useState, useEffect } from 'react';

const appliances = [
  { icon: '🧊', name: 'یخچال فریزر', slug: 'refrigerator' },
  { icon: '🌀', name: 'ماشین لباسشویی', slug: 'washing-machine' },
  { icon: '🍽️', name: 'ماشین ظرفشویی', slug: 'dishwasher' },
  { icon: '❄️', name: 'کولر گازی', slug: 'air-conditioner', hot: true },
  { icon: '💧', name: 'آبسردکن', slug: 'water-dispenser' },
  { icon: '📺', name: 'مایکروفر', slug: 'microwave' },
];

const brands = ['مجیک', 'سامسونگ', 'ال‌جی', 'بوش', 'اسنوا', 'گری', 'پارس‌خزر'];

export default function Hero() {
  const [selectedAppliance, setSelectedAppliance] = useState<number | null>(null);
  const [stats, setStats] = useState({ repairs: 0, technicians: 0, cities: 0 });

  useEffect(() => {
    // Animate counters
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    
    const targets = { repairs: 12500, technicians: 85, cities: 25 };
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      
      setStats({
        repairs: Math.floor(targets.repairs * eased),
        technicians: Math.floor(targets.technicians * eased),
        cities: Math.floor(targets.cities * eased),
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1F2D] via-[#1A3545] to-[#0D2A20]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_10%_50%,rgba(42,157,143,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_90%_20%,rgba(231,111,81,0.1),transparent_50%)]" />
        
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-teal-400 text-sm font-medium">نمایندگی رسمی و مجاز</span>
              <span className="px-2 py-0.5 rounded-full bg-coral-500/20 text-coral-400 text-xs font-bold">
                ۲۴/۷
              </span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
                <span className="text-white">تعمیر لوازم خانگی</span>
                <br />
                <span className="text-gradient-teal">در محل شما</span>
              </h1>
              <p className="text-lg text-white/60 max-w-xl leading-relaxed">
                نمایندگی رسمی مجیک، سامسونگ، ال‌جی و پارس‌خزر در تهران. 
                تعمیر تخصصی با گارانتی ۹۰ روزه و قطعات اصلی.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: '✓', text: ' پشتیبانی ۹۰ روزه' },
                { icon: '⚡', text: 'اعزام زیر ۲ ساعت' },
                { icon: '🛡️', text: 'قطعات اصلی' },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10"
                >
                  <span className="text-teal-400">{badge.icon}</span>
                  <span className="text-sm text-white/80">{badge.text}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: stats.repairs.toLocaleString('fa-IR'), label: 'تعمیر موفق', suffix: '+' },
                { value: stats.technicians.toLocaleString('fa-IR'), label: 'تکنسین متخصص', suffix: '+' },
                { value: stats.cities.toLocaleString('fa-IR'), label: 'شهر ایران', suffix: '+' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    {stat.value}
                    <span className="text-teal-400">{stat.suffix}</span>
                  </div>
                  <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Booking Widget */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 via-coral-500/20 to-teal-500/20 rounded-3xl blur-2xl animate-pulse-glow" />
            
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 border border-teal-500/20">
              {/* Summer Special Banner */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-gradient-to-r from-coral-500 to-orange-500 text-white text-sm font-bold shadow-lg shadow-coral-500/30 flex items-center gap-2">
                <span className="animate-bounce">☀️</span>
                تخفیف تابستانی کولر گازی
              </div>

              <div className="pt-6 space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-bold text-white mb-2">درخواست تعمیر آنلاین</h2>
                  <p className="text-sm text-white/50">در کمتر از ۶۰ ثانیه درخواست خود را ثبت کنید</p>
                </div>

                {/* Step 1: Appliance Selection */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-6 h-6 rounded-full bg-teal-500 text-white text-xs flex items-center justify-center font-bold">۱</span>
                    دستگاه خود را انتخاب کنید
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {appliances.map((appliance, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedAppliance(i)}
                        className={`relative p-3 rounded-xl transition-all ${
                          selectedAppliance === i
                            ? 'bg-teal-500/20 border-2 border-teal-500 scale-105'
                            : 'bg-white/5 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10'
                        }`}
                      >
                        {appliance.hot && (
                          <span className="absolute -top-1 -left-1 px-1.5 py-0.5 rounded text-[8px] bg-coral-500 text-white font-bold">
                            HOT
                          </span>
                        )}
                        <div className="text-2xl mb-1">{appliance.icon}</div>
                        <div className="text-xs text-white/80">{appliance.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Brand Selection */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-6 h-6 rounded-full bg-teal-500/50 text-white text-xs flex items-center justify-center font-bold">۲</span>
                    برند را انتخاب کنید
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all">
                    <option value="" className="bg-[#1A3545]">انتخاب برند...</option>
                    {brands.map((brand) => (
                      <option key={brand} value={brand} className="bg-[#1A3545]">{brand}</option>
                    ))}
                  </select>
                </div>

                {/* Step 3: Phone Number */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-6 h-6 rounded-full bg-teal-500/30 text-white text-xs flex items-center justify-center font-bold">۳</span>
                    شماره موبایل
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="۰۹۱۲-۳۴۵-۶۷۸۹"
                      className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-left direction-ltr"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40">📱</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-coral-500 to-orange-500 text-white font-bold text-lg shadow-lg shadow-coral-500/30 hover:shadow-coral-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                  <span>ثبت درخواست رایگان</span>
                  <span className="text-2xl">←</span>
                </button>

                {/* Trust Note */}
                <p className="text-center text-xs text-white/40 flex items-center justify-center gap-2">
                  <span>🔒</span>
                  اطلاعات شما محرمانه است و فقط برای هماهنگی تعمیر استفاده می‌شود
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/40">اسکرول کنید</span>
        <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
