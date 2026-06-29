const serviceMap: Record<string, { title: string; description: string }> = {
  refrigerator: {
    title: 'تعمیر یخچال و فریزر',
    description: 'تعمیرات تخصصی یخچال‌های خانگی و صنعتی با قطعات اورجینال و گارانتی ۹۰ روزه.',
  },
  'washing-machine': {
    title: 'تعمیر ماشین لباسشویی',
    description: 'عیب‌یابی و تعمیر سریع ماشین لباسشویی با پشتیبانی تلفنی و خدمات در محل.',
  },
  'air-conditioner': {
    title: 'تعمیر کولر گازی',
    description: 'سرویس و تعمیر کولر گازی در تهران و کرج با تجربه در انواع برندها.',
  },
  dishwasher: {
    title: 'تعمیر ماشین ظرفشویی',
    description: 'پشتیبانی تعمیراتی دقیق برای ظرفشویی‌های شما، همراه با قطعات اصلی.',
  },
  microwave: {
    title: 'تعمیر مایکروفر',
    description: 'عیب‌یابی و تعمیر مایکروفر، سرویس سریع و نصب دوباره در محل.',
  },
  'vacuum-cleaner': {
    title: 'تعمیر جاروبرقی',
    description: 'تعمیر و سرویس جاروبرقی‌های خانگی با ارائه ضمانت کیفیت و خدمات همین روز.',
  },
};

export default function RepairServicePage({ slug }: { slug: string }) {
  const service = serviceMap[slug] || {
    title: 'خدمات تعمیر تخصصی',
    description: 'خدمات تعمیر لوازم خانگی با تیمی از تکنسین‌های حرفه‌ای برای همه برندها و مدل‌ها.',
  };

  return (
    <section className="relative pt-32 pb-24">
      <div className="absolute inset-0 bg-gradient-to-br from-[#071521] via-[#0b2233] to-[#131d2b]" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[3rem] border border-white/10 bg-white/5 p-10 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="space-y-6 text-center">
            <div className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-500/10 px-4 py-2 text-sm text-teal-200">
              خدمات تعمیر
            </div>
            <h1 className="text-5xl font-black text-white">{service.title}</h1>
            <p className="max-w-3xl mx-auto text-white/70 leading-8">{service.description}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/#request" className="rounded-full bg-coral-500 px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_70px_rgba(231,111,81,0.2)] transition hover:scale-[1.01]">
                ثبت درخواست فوری
              </a>
              <a href="tel:09128755173" className="rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
                تماس اضطراری
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
