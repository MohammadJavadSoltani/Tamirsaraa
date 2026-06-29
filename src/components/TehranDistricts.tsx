const districts = [
  {
    id: 'west',
    name: 'غرب تهران',
    slug: '/locations/tehran/west/',
    eta: '۴۵ تا ۷۰ دقیقه',
    areas: ['پونک', 'اکباتان', 'شهرک غرب', 'جنت‌آباد', 'صادقیه', 'تهرانسر'],
    focus: ['کولر گازی', 'یخچال ساید', 'لباسشویی'],
    map: 'radial-gradient(circle at 24% 48%, rgba(231,111,81,0.95), transparent 9%), radial-gradient(circle at 38% 35%, rgba(233,196,106,0.75), transparent 7%), linear-gradient(135deg, #142033, #3a1f36)',
    accent: 'coral',
  },
  {
    id: 'north',
    name: 'شمال تهران',
    slug: '/locations/tehran/north/',
    eta: '۵۰ تا ۸۰ دقیقه',
    areas: ['نیاوران', 'فرمانیه', 'الهیه', 'تجریش', 'ولنجک', 'زعفرانیه'],
    focus: ['ظرفشویی', 'یخچال ساید', 'مایکروفر'],
    map: 'radial-gradient(circle at 52% 22%, rgba(139,92,246,0.95), transparent 10%), radial-gradient(circle at 65% 34%, rgba(59,191,175,0.7), transparent 7%), linear-gradient(135deg, #101b2c, #251a45)',
    accent: 'violet',
  },
  {
    id: 'central',
    name: 'مرکز تهران',
    slug: '/locations/tehran/central/',
    eta: '۳۰ تا ۶۰ دقیقه',
    areas: ['ونک', 'میر داماد', 'ولیعصر', 'آرژانتین', 'یوسف‌آباد', 'مطهری'],
    focus: ['لباسشویی', 'ظرفشویی', 'یخچال'],
    map: 'radial-gradient(circle at 50% 50%, rgba(233,196,106,0.95), transparent 10%), radial-gradient(circle at 43% 62%, rgba(244,162,97,0.75), transparent 7%), linear-gradient(135deg, #10272d, #3a2d16)',
    accent: 'yellow',
  },
  {
    id: 'east',
    name: 'شرق تهران',
    slug: '/locations/tehran/east/',
    eta: '۴۰ تا ۷۵ دقیقه',
    areas: ['تهرانپارس', 'نارمک', 'مجیدیه', 'رسالت', 'حکیمیه', 'پیروزی'],
    focus: ['کولر گازی', 'آبسردکن', 'لباسشویی'],
    map: 'radial-gradient(circle at 76% 47%, rgba(59,191,175,0.95), transparent 10%), radial-gradient(circle at 68% 61%, rgba(233,196,106,0.7), transparent 7%), linear-gradient(135deg, #092126, #113c38)',
    accent: 'teal',
  },
  {
    id: 'south',
    name: 'جنوب تهران',
    slug: '/locations/tehran/south/',
    eta: '۵۰ تا ۹۰ دقیقه',
    areas: ['یافت‌آباد', 'شادآباد', 'مولوی', 'خزانه', 'نازی‌آباد', 'راه‌آهن'],
    focus: ['یخچال', 'لباسشویی', 'مایکروفر'],
    map: 'radial-gradient(circle at 49% 76%, rgba(244,162,97,0.95), transparent 11%), radial-gradient(circle at 38% 70%, rgba(231,111,81,0.65), transparent 7%), linear-gradient(135deg, #191b29, #3a2415)',
    accent: 'orange',
  },
  {
    id: 'karaj',
    name: 'کرج و حومه',
    slug: '/locations/karaj/',
    eta: '۶۰ تا ۱۲۰ دقیقه',
    areas: ['کرج', 'گوهردشت', 'مهرشهر', 'فردیس', 'ماهدشت', 'نظرآباد'],
    focus: ['کولر گازی', 'یخچال', 'ظرفشویی'],
    map: 'radial-gradient(circle at 18% 68%, rgba(56,189,248,0.9), transparent 11%), radial-gradient(circle at 30% 58%, rgba(139,92,246,0.65), transparent 8%), linear-gradient(135deg, #0d1f2d, #172554)',
    accent: 'cyan',
  },
];

const accentClasses = {
  coral: 'border-coral-500/40 bg-coral-500/10 text-coral-300',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
  yellow: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-300',
  teal: 'border-teal-500/40 bg-teal-500/10 text-teal-300',
  orange: 'border-orange-500/40 bg-orange-500/10 text-orange-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
};

export default function TehranDistricts() {
  return (
    <section id="locations" className="relative py-20 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F2535] via-[#0D1F2D] to-[#0D1F2D]" />
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(90deg,white_1px,transparent_1px),linear-gradient(white_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-6">
            <span>📍</span>
            <span className="text-teal-400 text-sm font-medium">پوشش محلی تهران و کرج</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            منطقه خود را انتخاب کنید
          </h2>
          <p className="text-white/55 max-w-2xl mx-auto">
            هر منطقه صفحه و اطلاعات مخصوص خودش را دارد: زمان تقریبی اعزام، محله‌های تحت پوشش، سرویس‌های پرتکرار و نقشه همان محدوده.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {districts.map((district) => (
            <a
              key={district.id}
              href={`#region-${district.id}`}
              className={`group p-5 rounded-2xl border transition-all hover:-translate-y-1 ${accentClasses[district.accent as keyof typeof accentClasses]}`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-white group-hover:text-current transition-colors">
                  {district.name}
                </h3>
                <span className="text-xs px-2 py-1 rounded-full bg-black/20">{district.eta}</span>
              </div>
              <div className="text-xs font-mono opacity-70 mb-4">{district.slug}</div>
              <div className="flex flex-wrap gap-1.5">
                {district.areas.slice(0, 4).map((area) => (
                  <span key={area} className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-white/70">
                    {area}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <div className="space-y-8">
          {districts.map((district) => (
            <article
              key={district.id}
              id={`region-${district.id}`}
              className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 p-5 sm:p-7 rounded-3xl bg-white/[0.04] border border-white/10 scroll-mt-28"
            >
              <div>
                <div className={`inline-flex mb-4 px-3 py-1 rounded-full border text-xs ${accentClasses[district.accent as keyof typeof accentClasses]}`}>
                  اعزام: {district.eta}
                </div>
                <h3 className="text-2xl font-black text-white mb-3">{district.name}</h3>
                <p className="text-white/55 text-sm leading-7 mb-5">
                  تیم نزدیک به {district.name} برای کاهش زمان انتظار انتخاب می‌شود. بعد از ثبت درخواست، اپراتور با شما تماس می‌گیرد و نزدیک‌ترین تکنسین هماهنگ می‌شود.
                </p>
                <div className="mb-5">
                  <div className="text-sm font-bold text-white mb-2">محله‌های پرتکرار</div>
                  <div className="flex flex-wrap gap-2">
                    {district.areas.map((area) => (
                      <span key={area} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/70">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white mb-2">سرویس‌های پرتقاضا</div>
                  <div className="grid grid-cols-3 gap-2">
                    {district.focus.map((item) => (
                      <a key={item} href="#home" className="text-center px-3 py-3 rounded-xl bg-black/20 border border-white/10 text-xs text-white/75 hover:border-teal-400/40 hover:text-white transition-colors">
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative min-h-[280px] rounded-3xl overflow-hidden border border-white/10" style={{ background: district.map }}>
                <div className="absolute inset-0 opacity-30 bg-[linear-gradient(90deg,white_1px,transparent_1px),linear-gradient(white_1px,transparent_1px)] bg-[size:34px_34px]" />
                <div className="absolute inset-[12%] rounded-[45%] border border-white/20 rotate-[-8deg]" />
                <div className="absolute inset-[24%] rounded-[44%] border border-white/20 rotate-[10deg]" />
                <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-black/35 backdrop-blur-md border border-white/10 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white font-bold">نقشه محدوده {district.name}</span>
                    <span className="text-xs text-white/60">پین‌های داغ = درخواست بیشتر</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
