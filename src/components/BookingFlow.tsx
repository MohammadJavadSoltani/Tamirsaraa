const steps = [
  {
    num: '۱',
    title: 'دستگاه را انتخاب کنید',
    time: 'چند ثانیه',
    desc: 'نوع دستگاه و برند را مشخص کنید تا درخواست دقیق‌تر ثبت شود.',
    icon: '🔧',
  },
  {
    num: '۲',
    title: 'شماره تماس بگذارید',
    time: 'کمتر از یک دقیقه',
    desc: 'فقط شماره موبایل کافی است. نیازی به فرم طولانی نیست.',
    icon: '📱',
  },
  {
    num: '۳',
    title: 'ما سریع تماس می‌گیریم',
    time: 'در اولین فرصت',
    desc: 'اپراتور مشکل را می‌پرسد، حدود هزینه را توضیح می‌دهد و زمان اعزام را هماهنگ می‌کند.',
    icon: '☎️',
  },
  {
    num: '۴',
    title: 'برای موارد فوری تماس بگیرید',
    time: '۲۴/۷',
    desc: 'اگر خرابی فوری است، مستقیم با خط اضطراری تماس بگیرید تا سریع‌تر هماهنگ شود.',
    icon: '⚡',
  },
];

const assurances = [
  'بدون تایید پیامکی و مراحل اضافه',
  'تماس مستقیم اپراتور برای هماهنگی دقیق',
  'امکان تماس فوری با تعمیر سرا',
  'ثبت گارانتی ۹۰ روزه بعد از انجام تعمیر',
];

export default function BookingFlow() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] via-[#112530] to-[#0D1F2D]" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,rgba(244,162,97,0.25),transparent_30%),radial-gradient(circle_at_82%_60%,rgba(59,191,175,0.22),transparent_28%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 mb-6">
            <span>⚡</span>
            <span className="text-orange-400 text-sm font-medium">درخواست سریع تعمیر</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            جریان رزرو — <span className="text-gradient-warm">کمتر از ۶۰ ثانیه</span>
          </h2>
          <p className="text-white/55 max-w-2xl mx-auto">
            درخواست را کوتاه ثبت کنید؛ ما سریع با شما تماس می‌گیریم. اگر موضوع فوری است، همان لحظه با تعمیر سرا تماس بگیرید.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-orange-500/40 hover:bg-orange-500/5 transition-all h-full"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-coral-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-coral-500/20">
                  {step.num}
                </div>
                <div className="text-3xl">{step.icon}</div>
              </div>
              <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
              <div className="text-xs text-orange-300 mb-3">{step.time}</div>
              <p className="text-sm text-white/50 leading-7">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_0.8fr] gap-6 items-stretch">
          <div className="rounded-3xl bg-gradient-to-br from-teal-500/12 via-white/[0.04] to-coral-500/10 border border-white/10 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-5">بعد از ثبت درخواست چه می‌شود؟</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {assurances.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-black/20 border border-white/10 p-4">
                  <span className="text-teal-400 mt-0.5">✓</span>
                  <span className="text-sm text-white/70">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <a
            href="tel:+982112345678"
            className="group rounded-3xl bg-gradient-to-br from-coral-500 to-orange-500 p-8 flex flex-col justify-between min-h-[240px] shadow-2xl shadow-coral-500/20 hover:scale-[1.01] transition-transform"
          >
            <div>
              <div className="text-5xl mb-5">☎️</div>
              <h3 className="text-2xl font-black text-white mb-3">خرابی فوری است؟</h3>
              <p className="text-white/80 leading-7">
                برای یخچال از کار افتاده، نشتی آب، خرابی کولر در گرما یا هر مورد اضطراری، مستقیم تماس بگیرید.
              </p>
            </div>
            <div className="mt-8 text-xl font-black text-white group-hover:tracking-wide transition-all">
              ۰۲۱-۱۲۳۴-۵۶۷۸
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
