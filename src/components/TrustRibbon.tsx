export default function TrustRibbon() {
  const trustItems = [
    { icon: '✓', text: 'پشتیبانی ۲۴/۷', color: 'teal' },
    { icon: '⚡', text: 'اعزام زیر ۲ ساعت', color: 'coral' },
    { icon: '👨‍🔧', text: 'مجرب‌ترین تکنسین‌ها', color: 'yellow' },
    { icon: '📋', text: 'کمترین هزینه', color: 'orange' },
    { icon: '⚙️', text: 'قطعات اصلی', color: 'teal' },
  ];

  return (
    <section className="relative py-8 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal-900/50 via-[#1A3545] to-teal-900/50" />
      
      {/* Animated Border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {trustItems.map((item, i) => (
            <div
              key={i}
              className="group flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 transition-all cursor-default"
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg bg-gradient-to-br ${
                  item.color === 'teal'
                    ? 'from-teal-500/20 to-teal-600/30 text-teal-400'
                    : item.color === 'coral'
                    ? 'from-coral-500/20 to-coral-600/30 text-coral-400'
                    : item.color === 'yellow'
                    ? 'from-yellow-500/20 to-yellow-600/30 text-yellow-400'
                    : 'from-orange-500/20 to-orange-600/30 text-orange-400'
                } group-hover:scale-110 transition-transform`}
              >
                {item.icon}
              </span>
              <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
