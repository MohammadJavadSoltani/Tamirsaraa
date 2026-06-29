import { useState, useEffect } from 'react';
import WhatsAppIcon from '../assets/WhatsApp.png';
import BaleIcon from '../assets/bale.png';

export default function FloatingActions() {
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // Show WhatsApp after 3 seconds
    const timer = setTimeout(() => {
      setShowWhatsApp(true);
    }, 3000);

    // Show back to top button on scroll
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const supportLinks = [
    {
      href: 'https://wa.me/989123456789?text=سلام، درخواست تعمیر لوازم خانگی دارم',
      label: 'پشتیبانی واتساپ',
      imageSrc: WhatsAppIcon,
      alt: 'واتساپ',
      bg: 'bg-[#25D366]',
      border: 'border-green-500/30',
    },
    {
      href: 'https://ble.ir/taamirsaraa',
      label: 'پشتیبانی بله',
      imageSrc: BaleIcon,
      alt: 'بله',
      bg: 'bg-[#0E70B3]',
      border: 'border-blue-500/30',
    },
  ];

  return (
    <>
      {/* Floating Phone Button - Mobile Only */}
      <a
        href="tel:+982112345678"
        className="fixed bottom-4 right-4 z-50 sm:hidden flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-coral-500 to-orange-500 text-white font-bold shadow-lg shadow-coral-500/30 animate-bounce-gentle"
      >
        <span className="text-lg">📞</span>
        <span>تماس فوری</span>
      </a>

      {/* Support Floating Buttons */}
      <div
        className={`fixed bottom-4 left-4 z-50 flex flex-col gap-3 transition-all duration-500 ${
          showWhatsApp
            ? 'translate-x-0 opacity-100'
            : '-translate-x-full opacity-0'
        }`}
      >
        {supportLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-3 px-5 py-3 rounded-full text-white font-bold shadow-lg shadow-black/20 ${item.bg} ${item.border} transition-all hover:shadow-lg`}
          >
            <img
              src={item.imageSrc}
              alt={item.alt}
              className="w-6 h-6 object-contain"
            />
            <span className="hidden sm:inline">{item.label}</span>
          </a>
        ))}
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-20 left-4 z-50 w-12 h-12 rounded-full bg-teal-500/20 border border-teal-500/50 text-teal-400 flex items-center justify-center transition-all duration-300 hover:bg-teal-500/30 ${
          showBackToTop
            ? 'translate-y-0 opacity-100'
            : 'translate-y-10 opacity-0 pointer-events-none'
        }`}
        aria-label="برگشت به بالا"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* Navigation Dots */}
      <nav
        className="fixed top-1/2 right-4 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3"
        aria-label="بخش‌های سند"
      >
        {[
          { href: '/', title: 'صفحه اصلی' },
          { href: '/brands/', title: 'برندها' },
          { href: '/locations/', title: 'مناطق' },
          { href: '/blog/', title: 'بلاگ' },
          { href: '/contact/', title: 'تماس' },
        ].map((item, i) => (
          <a
            key={i}
            href={item.href}
            title={item.title}
            className="w-3 h-3 rounded-full bg-white/20 hover:bg-teal-400 hover:scale-150 transition-all"
          />
        ))}
      </nav>
    </>
  );
}
