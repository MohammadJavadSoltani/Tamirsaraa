import RequestPanel from '../components/RequestPanel';
import { regions } from '../data/siteData';

export function RegionsIndexPage() {
  return (
    <section className="relative pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] to-[#10283A]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-sm mb-5">مناطق</div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">پوشش تهران و کرج</h1>
          <p className="text-white/55 max-w-2xl mx-auto leading-8">هر منطقه صفحه اختصاصی، محله‌های تحت پوشش و نقشه واقعی خودش را دارد.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {regions.map((region) => (
            <a key={region.slug} href={region.path} className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 hover:border-teal-400/40 transition-all">
              <h2 className="text-2xl font-black text-white mb-2">{region.name}</h2>
              <div className="text-teal-300 text-sm mb-4">اعزام: {region.eta}</div>
              <p className="text-white/55 leading-7 mb-5">{region.description}</p>
              <div className="flex flex-wrap gap-2">
                {region.areas.slice(0, 4).map((area) => (
                  <span key={area} className="px-3 py-1 rounded-full bg-white/8 border border-white/10 text-xs text-white/70">{area}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RegionPage({ slug }: { slug: string }) {
  const region = regions.find((item) => item.slug === slug);

  if (!region) {
    return (
      <section className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-black text-white mb-5">منطقه پیدا نشد</h1>
        <a href="/locations/" className="text-teal-300 hover:underline">بازگشت به مناطق</a>
      </section>
    );
  }

  const [lat, lon] = region.center.split(',').map(Number);
  const bbox = `${lon - 0.035},${lat - 0.025},${lon + 0.035},${lat + 0.025}`;

  return (
    <section className="relative pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1F2D] via-[#10283A] to-[#241936]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          <div>
            <div className="inline-flex mb-5 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-sm">
              اعزام تقریبی: {region.eta}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-5">تعمیر لوازم خانگی {region.name}</h1>
            <p className="text-lg text-white/60 leading-8 mb-8">{region.description}</p>

            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/[0.04] mb-8">
              <iframe
                title={`نقشه ${region.name}`}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`}
                className="w-full h-[360px] border-0"
                loading="lazy"
              />
              <div className="p-4 text-sm text-white/55">نقشه محدوده {region.name} بر اساس OpenStreetMap نمایش داده می‌شود.</div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <Panel title="محله‌های تحت پوشش" items={region.areas} />
              <Panel title="سرویس‌های پرتکرار" items={region.demand} />
            </div>
          </div>
          <RequestPanel compact />
        </div>
      </div>
    </section>
  );
}

function Panel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6">
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-200 text-sm">{item}</span>
        ))}
      </div>
    </div>
  );
}
