const steps = [
  {
    num: '۱',
    icon: '📱',
    title: 'درخواست آنلاین',
    desc: 'دستگاه و برند خود را انتخاب کنید و شماره موبایل را وارد نمایید. در کمتر از ۶۰ ثانیه!',
    color: 'teal',
  },
  {
    num: '۲',
    icon: '🛵',
    title: 'اعزام تکنسین',
    desc: 'تکنسین متخصص در کمتر از ۹۰ دقیقه به محل شما اعزام می‌شود. پیگیری زنده از طریق واتساپ.',
    color: 'orange',
  },
  {
    num: '۳',
    icon: '🔧',
    title: 'تعمیر در محل',
    desc: 'تعمیر توسط تکنسین متخصص با قطعات اصلی و گارانتی ۹۰ روزه کتبی انجام می‌شود.',
    color: 'coral',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] via-[#0F2535] to-[#0D1F2D]" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-teal-500/10 rounded-full animate-spin-slow" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 border border-coral-500/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 mb-6">
            <span>⚡</span>
            <span className="text-orange-400 text-sm font-medium">فرآیند ساده</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            چگونه کار می‌کند؟ <span className="text-gradient-warm">سه مرحله ساده</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            از ثبت درخواست تا تعمیر کامل دستگاه، همه چیز در کمتر از ۲ ساعت
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-orange-500 to-coral-500 rounded-full hidden lg:block -translate-y-1/2" />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className="relative group"
              >
                {/* Card */}
                <div className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/5 transition-all duration-500 text-center">
                  {/* Step Number Badge */}
                  <div className={`absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-lg ${
                    step.color === 'teal' ? 'bg-gradient-to-br from-teal-400 to-teal-600 shadow-teal-500/30' :
                    step.color === 'orange' ? 'bg-gradient-to-br from-orange-400 to-orange-600 shadow-orange-500/30' :
                    'bg-gradient-to-br from-coral-400 to-coral-600 shadow-coral-500/30'
                  }`}>
                    {step.num}
                  </div>

                  {/* Icon */}
                  <div className="text-6xl mb-6 mt-4 transform group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>

                  {/* Description */}
                  <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                </div>

                {/* Arrow */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -left-4 -translate-y-1/2 text-2xl text-teal-500 animate-pulse">
                    ◀
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="inline-flex items-center gap-4 px-10 py-5 rounded-2xl bg-gradient-to-r from-coral-500 to-orange-500 text-white font-bold text-lg shadow-xl shadow-coral-500/30 hover:shadow-coral-500/50 hover:scale-105 transition-all">
            <span>همین الان درخواست بدهید</span>
            <span className="text-2xl animate-bounce-gentle">←</span>
          </button>
        </div>
      </div>
    </section>
  );
}
