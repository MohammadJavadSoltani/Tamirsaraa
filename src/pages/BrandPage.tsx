import RequestPanel from '../components/RequestPanel';
import { brands } from '../data/siteData';

export function BrandsIndexPage() {
  return (
    <section className="relative pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] to-[#10283A]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageTitle label="برندها" title="صفحه اختصاصی هر برند" desc="برای هر برند، خدمات، خرابی‌های رایج و مسیر ثبت درخواست جداگانه آماده شده است." />
        <div className="grid md:grid-cols-2 gap-5">
          {brands.map((brand) => (
            <a key={brand.slug} href={brand.path} className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 hover:border-teal-400/40 transition-all">
              <div className="text-sm mb-3" style={{ color: brand.accent }}>{brand.badge}</div>
              <h2 className="text-2xl font-black text-white mb-3">{brand.title}</h2>
              <p className="text-white/55 leading-7 mb-5">{brand.description}</p>
              <div className="flex flex-wrap gap-2">
                {brand.appliances.slice(0, 4).map((item) => (
                  <span key={item} className="px-3 py-1 rounded-full bg-white/8 border border-white/10 text-xs text-white/70">{item}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandPage({ slug }: { slug: string }) {
  const brand = brands.find((item) => item.slug === slug);

  if (!brand) return <NotFound title="برند پیدا نشد" href="/brands/" label="بازگشت به برندها" />;

  return (
    <section className="relative pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1F2D] via-[#10283A] to-[#241936]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-start">
          <div>
            <div className="inline-flex mb-5 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-sm" style={{ color: brand.accent }}>
              {brand.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-5">{brand.title}</h1>
            <p className="text-lg text-white/60 leading-8 mb-8">{brand.description}</p>

            <div className="grid md:grid-cols-2 gap-5 mb-8">
              <InfoPanel title="خدمات قابل درخواست" items={brand.appliances} accent={brand.accent} />
              <InfoPanel title="خرابی‌های رایج" items={brand.commonIssues} accent={brand.accent} />
            </div>

            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6">
              <h2 className="text-2xl font-black text-white mb-4">فرآیند تعمیر {brand.name}</h2>
              <p className="text-white/55 leading-8">
                بعد از ثبت درخواست، اپراتور مدل دستگاه و نشانه خرابی را می‌پرسد. سپس تکنسین آشنا با محصولات {brand.name} هماهنگ می‌شود و قبل از شروع کار، هزینه و قطعات مورد نیاز توضیح داده می‌شود.
              </p>
            </div>
          </div>
          <RequestPanel compact />
        </div>
      </div>
    </section>
  );
}

function InfoPanel({ title, items, accent }: { title: string; items: string[]; accent: string }) {
  return (
    <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6">
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-3 text-white/70">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function PageTitle({ label, title, desc }: { label: string; title: string; desc: string }) {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-sm mb-5">{label}</div>
      <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">{title}</h1>
      <p className="text-white/55 max-w-2xl mx-auto leading-8">{desc}</p>
    </div>
  );
}

function NotFound({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <section className="pt-40 pb-20 text-center">
      <h1 className="text-4xl font-black text-white mb-5">{title}</h1>
      <a href={href} className="text-teal-300 hover:underline">{label}</a>
    </section>
  );
}
