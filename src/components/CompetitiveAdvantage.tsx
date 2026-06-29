const comparisons = [
  { feature: 'نمایندگی و تخصص', us: 'تکنسین آشنا با برندهای مجیک، سامسونگ، ال‌جی و پارس‌خزر', them: 'تعمیرکار عمومی بدون تمرکز برند', advantage: true },
  { feature: 'اعلام هزینه', us: 'برآورد هزینه قبل از شروع کار و توضیح دلیل خرابی', them: 'ابهام تا پایان مراجعه', advantage: true },
  { feature: 'سرعت هماهنگی', us: 'تماس سریع اپراتور و هماهنگی نزدیک‌ترین تکنسین', them: 'انتظار طولانی برای پاسخ', advantage: true },
  { feature: 'قطعات', us: 'استفاده از قطعات اصلی یا هم‌کیفیت با تایید مشتری', them: 'نامشخص یا بدون توضیح', advantage: true },
  { feature: 'گارانتی خدمات', us: 'گارانتی کتبی ۹۰ روزه برای تعمیر انجام‌شده', them: 'وابسته به فرد تعمیرکار', advantage: true },
  { feature: 'پشتیبانی بعد از تعمیر', us: 'امکان تماس و پیگیری از همان شماره پشتیبانی', them: 'پیگیری سخت یا بدون پاسخ مشخص', advantage: true },
];

const valueCards = [
  {
    icon: '🧾',
    title: 'شفافیت هزینه',
    desc: 'قبل از تعمیر، مشکل و هزینه احتمالی را توضیح می‌دهیم تا با خیال راحت تصمیم بگیرید.',
    color: 'from-teal-500/15 to-transparent border-teal-500/30',
  },
  {
    icon: '⚡',
    title: 'هماهنگی سریع',
    desc: 'بعد از ثبت درخواست با شما تماس می‌گیریم. برای موارد فوری هم شماره تماس مستقیم همیشه در دسترس است.',
    color: 'from-coral-500/15 to-transparent border-coral-500/30',
  },
  {
    icon: '🛡️',
    title: 'تعمیر با ضمانت',
    desc: 'خدمات انجام‌شده با گارانتی ۹۰ روزه ثبت می‌شود تا بعد از مراجعه هم تنها نمانید.',
    color: 'from-yellow-500/15 to-transparent border-yellow-500/30',
  },
];

export default function CompetitiveAdvantage() {
  return (
    <section id="pricing" className="relative py-20 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] via-[#0F2838] to-[#0D1F2D]" />
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(90deg,white_1px,transparent_1px),linear-gradient(white_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-500/10 border border-coral-500/30 mb-6">
            <span>🏆</span>
            <span className="text-coral-400 text-sm font-medium">انتخاب مطمئن برای تعمیر در محل</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            چرا <span className="text-gradient-teal">تعمیر سرا</span>؟
          </h2>
          <p className="text-white/55 max-w-2xl mx-auto">
            ما فقط درخواست تعمیر ثبت نمی‌کنیم؛ مشکل دستگاه را دقیق می‌شنویم، تکنسین مناسب هماهنگ می‌کنیم و نتیجه کار را با ضمانت پیگیری می‌کنیم.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 mb-12">
          <div className="grid grid-cols-3 bg-teal-500/15 p-4">
            <div className="text-teal-400 font-semibold text-sm">موضوع</div>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-teal-500/20 text-teal-400 text-sm font-bold">
                تعمیر سرا
              </span>
            </div>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 text-white/50 text-sm">
                حالت رایج بازار
              </span>
            </div>
          </div>

          {comparisons.map((row) => (
            <div
              key={row.feature}
              className="grid grid-cols-3 p-4 border-t border-white/5 hover:bg-teal-500/5 transition-colors"
            >
              <div className="text-white/75 text-sm font-medium">{row.feature}</div>
              <div className="text-center">
                <span className="text-sm text-teal-300">
                  <span className="mr-1">✓</span>
                  {row.us}
                </span>
              </div>
              <div className="text-center text-sm text-white/40">{row.them}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {valueCards.map((card) => (
            <div key={card.title} className={`p-6 rounded-2xl bg-gradient-to-br ${card.color} border text-center`}>
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <p className="text-sm text-white/55 leading-7">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
