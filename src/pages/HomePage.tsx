import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { blogPosts, brands, regions } from '../data/siteData';
import RequestPanel from '../components/RequestPanel';
import TrustRibbon from '../components/TrustRibbon';
import Hero3DScene from '../components/Hero3DScene';
import HeroBannerImage from '../assets/Hero Banner.jpg';
import ServiceProcessImage from '../assets/Service Process.jpg';
import TechnicianPortraitImage from '../assets/Technician Portrait.jpg';
import EmergencyRepairImage from '../assets/Emergency Repair Scene.jpg';
import BrandExpertiseImage from '../assets/Brand Expertise Image.jpg';
import InHomeRepairImage from '../assets/In-Home Repair.jpg';
import WarrantyImage from '../assets/Warranty.jpeg';
import GenuinePartsImage from '../assets/Genuine Parts.jpg';
import CoverageAreaMapImage from '../assets/Coverage Area Map.jpg';
import BlogHeaderImages from '../assets/Blog Header Images.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  useEffect(() => {
    const panels = gsap.utils.toArray<HTMLElement>('.story-panel');
    panels.forEach((panel) => {
      gsap.fromTo(
        panel,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: panel,
            start: 'top 90%',
            end: 'top 35%',
            scrub: true,
          },
        }
      );
    });

    const visuals = gsap.utils.toArray<HTMLElement>('.story-visual');
    visuals.forEach((visual, index) => {
      gsap.fromTo(
        visual,
        { y: index % 2 === 0 ? 150 : -150, rotate: index % 2 === 0 ? 4 : -4 },
        {
          y: index % 2 === 0 ? -100 : 100,
          rotate: index % 2 === 0 ? -4 : 4,
          scrollTrigger: {
            trigger: visual,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <section id="home" className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Hero3DScene />
        </div>
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_left,rgba(59,191,175,0.16),transparent_22%),radial-gradient(circle_at_80%_15%,rgba(231,111,81,0.18),transparent_18%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-7">
              <span className="inline-flex items-center gap-3 rounded-full border border-teal-400/30 bg-teal-500/10 px-4 py-2 text-sm text-teal-200">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                تعمیرات در محل با سرعت و اطمینان
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
                تعمیر حرفه‌ای لوازم خانگی<br />
                با <span className="text-gradient-warm">گارانتی معتبر</span>
              </h1>
              <p className="text-lg text-white/75 max-w-xl leading-8">
                تعمیرات بقالان
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#booking" className="rounded-full border border-white/15 bg-white/5 px-10 py-4 text-base font-semibold text-white transition hover:bg-white/10">
                  درخواست تعمیر
                </a>
                <a href="tel:09128755173" className="rounded-full border border-teal-400/30 bg-teal-500/10 px-10 py-4 text-base font-semibold text-teal-200 transition hover:bg-teal-500/20">
                  تماس با مرکز خدمات
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 shadow-[0_40px_120px_rgba(0,0,0,0.3)]">
              <img
                src={HeroBannerImage}
                alt="Hero Banner"
                className="w-full h-[520px] object-cover transition duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f2d]/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section id="service-process" className="relative py-24 bg-[#081923] overflow-hidden">
        <div className="absolute -right-24 top-0 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 story-panel">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-cyan-200">
                فرایند سرویس</span>
              <h2 className="text-4xl font-black text-white">سرویس مرحله به مرحله</h2>
              <p className="text-white/70 leading-8 max-w-xl">
                 درخواست، پشتیبانی، حضور، تعمیر
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {['ثبت سریع درخواست', 'بررسی فوری مشکل', 'ارسال تعمیرکار', 'گارانتی قطعات'].map((step) => (
                  <div key={step} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/75">
                    {step}
                  </div>
                ))}
              </div>
            </div>
            <div className="story-visual relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#0f2635] shadow-[inset_0_0_120px_rgba(42,157,143,0.12)]">
              <img src={ServiceProcessImage} alt="Service Process" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-[#081923] overflow-hidden">
  <div className="absolute -left-20 top-1/3 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl" />
  <div className="absolute right-0 bottom-0 w-56 h-56 rounded-full bg-teal-500/10 blur-3xl" />
  
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="story-panel rounded-[3rem] border border-white/10 bg-[#081923]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden">
      <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/12 px-4 py-2 text-sm text-teal-200">
            تیم تکنسین‌ها
          </span>
          <h2 className="text-4xl font-black text-white">با تجربه‌ترین تکنسین‌ها</h2>
          <p className="text-white/70 leading-8 max-w-xl">
            پشتوانه ده‌ها سال تجربه ارائه خدمات فنی
          </p>
          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="text-3xl font-bold text-teal-400 mb-1">+۱۲</div>
              <div className="text-sm text-white/50">سال تجربه</div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="text-3xl font-bold text-teal-400 mb-1">+۱۷۲۰</div>
              <div className="text-sm text-white/50">تعمیر موفق</div>
            </div>
          </div>  

        </div>  
        
        <div className="story-visual rounded-[3rem] overflow-hidden border border-white/10 bg-[#0f2436] shadow-[inset_0_0_120px_rgba(231,111,81,0.12)]">
          <img 
            src={TechnicianPortraitImage} 
            alt="Technician Portrait" 
            className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" 
          />
        </div>
      </div>
    </div>
  </div>
</section>

      <section className="relative py-24 bg-[#06151f] overflow-hidden">
        <div className="absolute right-0 bottom-0 w-56 h-56 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="story-panel rounded-[3rem] border border-white/10 bg-[#0a1723]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-coral-500/12 px-4 py-2 text-sm text-coral-200">
                  اورژانسی</span>
                <h2 className="text-4xl font-black text-white">نیاز به تعمیر اضطراری</h2>
                <p className="text-white/70 leading-8 max-w-xl">
                  در شرایط اضطراری، تعمیر لوازم خانگی خود را به ما بسپارید و با ما مستقیما تماس حاضل کنید..
                </p>
                <a href="#booking" className="inline-flex items-center justify-center rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
                  دریافت سرویس اضطراری
                </a>
              </div>
              <div className="story-visual relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#142a3e] shadow-[inset_0_0_120px_rgba(231,111,81,0.12)]">
                <img src={EmergencyRepairImage} alt="Emergency Repair Scene" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
              </div>
            </div>
          </div>
        </div>
      </section>
{/* 
      <section className="relative py-24 overflow-hidden">
        <div className="absolute left-0 bottom-0 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10">
          <div className="story-panel rounded-[3rem] border border-white/10 bg-[#081923]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/12 px-4 py-2 text-sm text-teal-200">
                  چند برند یکجا</span>
                <h2 className="text-4xl font-black text-white">تخصص در برندهای مختلف</h2>
                <p className="text-white/70 leading-8 max-w-xl">
                  تصویر برندها بخش مهمی از اعتمادسازی است؛ نشان دهید که تعمیرکار شما با طیف گسترده‌ای از لوازم خانگی آشناست.
                </p>
              </div>
              <div className="story-visual rounded-[3rem] overflow-hidden border border-white/10 bg-[#0f2436] shadow-[inset_0_0_120px_rgba(42,157,143,0.12)]">
                <img src={BrandExpertiseImage} alt="Brand Expertise Image" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
              </div>
            </div>
          </div>

          <div className="story-panel rounded-[3rem] border border-white/10 bg-[#081923]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
              <div className="story-visual rounded-[3rem] overflow-hidden border border-white/10 bg-[#0f2436] shadow-[inset_0_0_120px_rgba(231,111,81,0.12)]">
                <img src={InHomeRepairImage} alt="In-Home Repair" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
              </div>
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/12 px-4 py-2 text-sm text-orange-200">
                  تعمیر در منزل</span>
                <h2 className="text-4xl font-black text-white">کیفیت حضور در خانه</h2>
                <p className="text-white/70 leading-8 max-w-xl">
                  فضای مناسبی برای نمایش تعامل تکنسین و مشتری در داخل منزل ایجاد کنید؛ این بخش حس اعتماد و سرویس‌دهی اختصاصی را تقویت می‌کند.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="relative py-24 bg-[#06151f] overflow-hidden">
        <div className="absolute right-0 top-12 w-72 h-72 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="story-panel rounded-[3rem] border border-white/10 bg-[#0b1722]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/12 px-4 py-2 text-sm text-teal-200">
                  کیفیت خدمات
                </span>
                <h2 className="text-4xl font-black text-white">حداکثر کیفیت و سرعت در ارائه خدمات</h2>
                <p className="text-white/70 leading-8 max-w-xl">
                  تعمیرات با پشتیبانی کامل انجام می‌شود.
                </p>
                <div className="grid gap-6 sm:grid-cols-2">
                  {[ 'قطعات اورجینال', 'پشتیبانی ۲۴/۷'].map((item) => (
                    <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-white/75">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="story-visual rounded-[3rem] overflow-hidden border border-white/10 bg-[#0f2436] shadow-[inset_0_0_120px_rgba(42,157,143,0.12)]">
                <img src={WarrantyImage} alt="Warranty" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute left-0 bottom-12 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10">
          <div className="story-panel rounded-[3rem] border border-white/10 bg-[#081923]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
              <div className="story-visual rounded-[3rem] overflow-hidden border border-white/10 bg-[#0f2436] shadow-[inset_0_0_120px_rgba(231,111,81,0.12)]">
                <img src={GenuinePartsImage} alt="Genuine Parts" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
              </div>
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/12 px-4 py-2 text-sm text-violet-200">
                  قطعات اورجینال</span>
                <h2 className="text-4xl font-black text-white">قطعات اصلی</h2>
                <p className="text-white/70 leading-8 max-w-xl">
                  اورجینال بودن قطعات یکی از مهم‌ترین موارد در طول عمر دستگاه شماست
                </p>
              </div>
            </div>
          </div>

          <a href={CoverageAreaMapImage} target="_blank" rel="noreferrer noopener" className="block">
            <div className="story-panel rounded-[3rem] border border-white/10 bg-[#081923]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden transition hover:shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
              <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
                <div className="space-y-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-coral-500/12 px-4 py-2 text-sm text-coral-200">
                    محدوده پوشش</span>
                  <h2 className="text-4xl font-black text-white">نقشه پوشش خدمات</h2>
                  <p className="text-white/70 leading-8 max-w-xl">
                    استان تهران، کرج و حومه.
                  </p>
                </div>
                <div className="story-visual rounded-[3rem] overflow-hidden border border-white/10 bg-[#0f2436] shadow-[inset_0_0_120px_rgba(42,157,143,0.12)]">
                  <img src={CoverageAreaMapImage} alt="Coverage Area Map" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>

      <section className="relative py-24 bg-[#06151f] overflow-hidden">
        <div className="absolute right-0 top-0 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a href="/blog/" className="block">
            <div className="story-panel rounded-[3rem] border border-white/10 bg-[#0b1722]/80 p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl overflow-hidden transition hover:shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
              <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
                <div className="space-y-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/12 px-4 py-2 text-sm text-teal-200">
                    بلاگ</span>
                  <h2 className="text-4xl font-black text-white">بلاگ‌های لوازم خانگی</h2>
                  <p className="text-white/70 leading-8 max-w-xl">
                   برخی خطاها و نکات عمومی لوازم خانگی را در بخش بلاگ‌های ما دنبال کنید.
                  </p>
                </div>
                <div className="story-visual rounded-[3rem] overflow-hidden border border-white/10 bg-[#0f2436] shadow-[inset_0_0_120px_rgba(42,157,143,0.12)]">
                  <img src={BlogHeaderImages} alt="Blog Header Images" className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105" />
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>

      <TrustRibbon />

      <section id="booking" className="relative py-24 bg-[#06151f] overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0d1f2d] to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RequestPanel />
        </div>
      </section>

      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-5">
          <SummaryCard title="برندها" href="/brands/" items={brands.map((b) => b.name)} />
          <SummaryCard title="مناطق" href="/locations/" items={regions.slice(0, 4).map((r) => r.name)} />
          <SummaryCard title="بلاگ" href="/blog/" items={blogPosts.slice(0, 4).map((p) => p.title)} />
        </div>
      </section>
    </>
  );
}

function SummaryCard({ title, href, items }: { title: string; href: string; items: string[] }) {
  return (
    <a href={href} className="group rounded-3xl bg-white/[0.04] border border-white/10 p-6 hover:border-teal-400/40 hover:bg-teal-500/5 transition-all">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-black text-white">{title}</h2>
        <span className="text-teal-300 group-hover:-translate-x-1 transition-transform">←</span>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item} className="text-sm text-white/55 truncate">{item}</div>
        ))}
      </div>
    </a>
  );
}
