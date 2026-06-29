import WhatsAppIcon from '../assets/WhatsApp.png';
import BaleIcon from '../assets/bale.png';
import LogoImage from '../assets/Logo.jpeg';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const persianYear = currentYear - 621;

  const contactMethods = [
    {
      href: 'tel:09128755173',
      icon: '📞',
      subtitle: 'خط اضطراری ۲۴/۷',
      detail: '۰۹۱۲-۸۷۵۵-۱۷۳',
      classes: 'bg-coral-500/10 border border-coral-500/30 hover:bg-coral-500/20',
    },
    {
      href: 'https://wa.me/989128755173',
      imageSrc: WhatsAppIcon,
      alt: 'واتساپ',
      subtitle: 'واتساپ',
      detail: '۰۹۱۲-۸۷۵۵-۱۷۳',
      classes: 'bg-green-500/10 border border-green-500/30 hover:bg-green-500/20',
    },
    {
      href: 'https://ble.ir/taamirsaraa',
      imageSrc: BaleIcon,
      alt: 'بله',
      subtitle: 'بله',
      detail: '@taamirsaraa',
      classes: 'bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20',
    },
  ];

  return (
    <footer id="contact" className="relative pt-20 pb-8 overflow-hidden scroll-mt-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F2D] to-[#071520]" />
      
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={LogoImage} 
                alt="تعمیر سرا" 
                className="h-14 object-contain"
              />
              <div>
                <div className="text-xl font-bold text-white">تعمیر سرا</div>
                <div className="text-xs text-teal-400">نمایندگی رسمی مجیک</div>
              </div>
            </div>
            <p className="text-sm text-white/50 mb-6 leading-relaxed">
              نمایندگی رسمی و مجاز تعمیرات لوازم خانگی مجیک، سامسونگ، ال‌جی و پارس‌خزر 
              در تهران و حومه. گارانتی ۹۰ روزه کتبی.
            </p>
            <div className="flex gap-3">
              {[
                { icon: '📱', href: 'tel:09128755173', label: 'تماس تلفنی' },
                { icon: '💬', href: 'https://wa.me/989128755173', label: 'واتساپ' },
                { icon: '📧', href: 'mailto:info@tamirsara.com', label: 'ایمیل' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-teal-500/50 hover:bg-teal-500/10 transition-all"
                >
                  <span>{item.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">دسترسی سریع</h4>
            <ul className="space-y-3">
              {[
                { label: 'صفحه اصلی', href: '/' },
                { label: 'نمایندگی مجیک', href: '/brands/magic/' },
                { label: 'درباره ما', href: '/about/' },
                { label: 'تماس با ما', href: '/contact/' },
                { label: 'بلاگ', href: '/blog/' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-teal-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">خدمات تعمیر</h4>
            <ul className="space-y-3">
              {[
                { label: 'تعمیر یخچال', href: '/repair/refrigerator/' },
                { label: 'تعمیر لباسشویی', href: '/repair/washing-machine/' },
                { label: 'تعمیر کولر گازی', href: '/repair/air-conditioner/', hot: true },
                { label: 'تعمیر ظرفشویی', href: '/repair/dishwasher/' },
                { label: 'تعمیر مایکروفر', href: '/repair/microwave/' },
                { label: 'تعمیر جاروبرقی', href: '/repair/vacuum-cleaner/' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-teal-400 transition-colors flex items-center gap-2">
                    {link.label}
                    {link.hot && (
                      <span className="px-1.5 py-0.5 rounded text-[8px] bg-coral-500/20 text-coral-400 font-bold">
                        HOT
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">تماس با ما</h4>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {contactMethods.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`flex flex-col items-center gap-4 p-5 rounded-3xl ${item.classes} transition-all group min-h-[140px] text-center`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center overflow-hidden">
                      {item.imageSrc ? (
                        <img
                          src={item.imageSrc}
                          alt={item.alt}
                          className="w-10 h-10 object-contain"
                        />
                      ) : (
                        <span className="text-3xl">{item.icon}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-white/50 mb-1">{item.subtitle}</div>
                      <div className="text-sm text-white font-bold break-words">{item.detail}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Brands */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-wrap justify-center gap-6 opacity-50">
            {['مجیک', 'سامسونگ', 'ال‌جی', 'بوش', 'پارس‌خزر', 'اسنوا', 'گری', 'حایر'].map((brand, i) => (
              <span key={i} className="text-sm text-white/60">{brand}</span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-white/30">
            © {persianYear} تعمیر سرا — تمامی حقوق محفوظ است
          </div>
          <div className="flex items-center gap-3 text-xs text-white/30">
            <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400/70">
              Blueprint v2 · June 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
