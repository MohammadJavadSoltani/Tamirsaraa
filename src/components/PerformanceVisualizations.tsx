const serviceDemand = [
  { label: 'AC units', value: 92, color: '#E76F51' },
  { label: 'Refrigerators', value: 78, color: '#3BBFAF' },
  { label: 'Washers', value: 64, color: '#E9C46A' },
  { label: 'Dishwashers', value: 51, color: '#8B5CF6' },
  { label: 'Microwaves', value: 36, color: '#F4A261' },
];

const responseFlow = [
  { step: 'Request', time: '1 min', color: 'from-coral-500 to-orange-500' },
  { step: 'Technician match', time: '7 min', color: 'from-teal-400 to-cyan-400' },
  { step: 'Local dispatch', time: '45 min', color: 'from-yellow-400 to-orange-400' },
  { step: 'Digital warranty', time: '90 days', color: 'from-violet-500 to-fuchsia-500' },
];

const districts = [
  { name: 'North', demand: 82, x: '48%', y: '18%', color: '#8B5CF6' },
  { name: 'West', demand: 94, x: '22%', y: '44%', color: '#E76F51' },
  { name: 'Center', demand: 73, x: '50%', y: '48%', color: '#E9C46A' },
  { name: 'East', demand: 61, x: '75%', y: '45%', color: '#3BBFAF' },
  { name: 'South', demand: 54, x: '48%', y: '76%', color: '#F4A261' },
];

function RingMetric({
  value,
  label,
  accent,
}: {
  value: number;
  label: string;
  accent: string;
}) {
  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl bg-white/[0.04] border border-white/10 p-5 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${accent}, transparent 48%)`,
        }}
      />
      <div
        className="relative w-28 h-28 rounded-full p-2"
        style={{
          background: `conic-gradient(${accent} ${value * 3.6}deg, rgba(255,255,255,0.09) 0deg)`,
        }}
      >
        <div className="w-full h-full rounded-full bg-[#0D1F2D] flex items-center justify-center border border-white/10">
          <span className="text-3xl font-black text-white">{value}</span>
        </div>
      </div>
      <div className="relative mt-4 text-sm text-white/70">{label}</div>
    </div>
  );
}

export default function PerformanceVisualizations() {
  return (
    <section id="insights" className="relative py-20 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#071520_0%,#18213A_35%,#3B2037_70%,#102A2C_100%)]" />
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_15%_20%,rgba(231,111,81,0.45),transparent_28%),radial-gradient(circle_at_80%_25%,rgba(139,92,246,0.35),transparent_24%),radial-gradient(circle_at_55%_90%,rgba(233,196,106,0.28),transparent_30%)]" />
      <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(90deg,white_1px,transparent_1px),linear-gradient(white_1px,transparent_1px)] bg-[size:42px_42px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/30 mb-5">
              <span>Data view</span>
              <span className="text-fuchsia-200 text-sm font-bold">Operational dashboard</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              تقاضا، سرعت و پوشش <span className="text-gradient-warm">در یک نگاه</span>
            </h2>
            <p className="text-white/60 max-w-2xl">
              A high-contrast visual layer for scanning the business: hot services, dispatch velocity, first-visit resolution and the pressure map across Tehran.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 min-w-full sm:min-w-[420px]">
            <RingMetric value={98} label="Satisfaction" accent="#3BBFAF" />
            <RingMetric value={91} label="On-time" accent="#E9C46A" />
            <RingMetric value={87} label="First visit" accent="#E76F51" />
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6">
          <div className="rounded-3xl bg-white/[0.05] border border-white/10 p-6 sm:p-8 overflow-hidden">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h3 className="text-xl font-bold text-white">Service demand chart</h3>
              <span className="text-xs text-coral-200 bg-coral-500/15 border border-coral-400/20 px-3 py-1 rounded-full">
                Summer 2026
              </span>
            </div>

            <div className="space-y-5">
              {serviceDemand.map((item) => (
                <div key={item.label} className="group">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-white/75">{item.label}</span>
                    <span className="font-black text-white">{item.value}%</span>
                  </div>
                  <div className="h-5 rounded-full bg-black/25 border border-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 group-hover:brightness-125"
                      style={{
                        width: `${item.value}%`,
                        background: `linear-gradient(90deg, ${item.color}, rgba(255,255,255,0.85))`,
                        boxShadow: `0 0 24px ${item.color}66`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white/[0.05] border border-white/10 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-8">Fast-response path</h3>
            <div className="space-y-5">
              {responseFlow.map((item, index) => (
                <div key={item.step} className="relative flex items-center gap-4">
                  {index < responseFlow.length - 1 && (
                    <div className="absolute right-6 top-12 bottom-[-20px] w-px bg-white/10" />
                  )}
                  <div className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-black shadow-lg`}>
                    {index + 1}
                  </div>
                  <div className="flex-1 rounded-2xl bg-black/20 border border-white/10 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-white font-bold">{item.step}</span>
                      <span className="text-sm text-white/60">{item.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-white/[0.05] border border-white/10 p-6 sm:p-8 overflow-hidden">
          <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold text-white mb-3">Tehran coverage heat map</h3>
              <p className="text-sm text-white/55 leading-7">
                Brighter nodes indicate higher request density, with west and north Tehran emphasized as high-priority service areas.
              </p>
            </div>

            <div className="relative min-h-[320px] rounded-3xl bg-[#08131B] border border-white/10 overflow-hidden">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.12),transparent_45%)]" />
              <div className="absolute inset-[12%] rounded-[45%] border border-white/10 rotate-[-8deg]" />
              <div className="absolute inset-[22%] rounded-[48%] border border-white/10 rotate-[12deg]" />
              {districts.map((district) => (
                <div
                  key={district.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: district.x, top: district.y }}
                >
                  <div
                    className="absolute inset-0 rounded-full blur-2xl opacity-70 animate-pulse"
                    style={{
                      width: `${district.demand}px`,
                      height: `${district.demand}px`,
                      backgroundColor: district.color,
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                  <div
                    className="relative w-16 h-16 rounded-2xl border border-white/20 flex flex-col items-center justify-center shadow-xl"
                    style={{ backgroundColor: `${district.color}33` }}
                  >
                    <span className="text-xs text-white/70">{district.name}</span>
                    <span className="text-lg font-black text-white">{district.demand}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
