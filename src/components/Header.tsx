import { useState, useEffect } from 'react';
import LogoImage from '../assets/Logo.jpeg';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'صفحه اصلی', href: '/' },
    { label: 'برندها', href: '/brands/' },
    { label: 'مناطق', href: '/locations/' },
    { label: 'بلاگ', href: '/blog/' },
    { label: 'تماس', href: '/contact/' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0D1F2D]/95 backdrop-blur-xl border-b border-teal-500/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src={LogoImage} 
              alt="تعمیر سرا" 
              className={`object-contain transition-all duration-500 ${
                isScrolled ? 'h-10' : 'h-12'
              }`}
            />
            <div>
              <h1 className="text-xl font-bold text-white">
                تعمیر سرا
              </h1>
              <p className="text-xs text-white/50">نمایندگی رسمی و مجاز</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-white/70 hover:text-teal-400 transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-right" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="tel:09128755173"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-teal-500/50 transition-all group"
            >
              <span className="text-lg animate-bounce-gentle">📞</span>
              <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                ۰۹۱۲-۸۷۵۵-۱۷۳
              </span>
            </a>
            <a href="/#request" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-coral-500 to-orange-500 text-white font-semibold text-sm shadow-lg shadow-coral-500/30 hover:shadow-coral-500/50 hover:scale-105 transition-all">
              درخواست تعمیر
            </a>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-white"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label="باز کردن منو"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
        >
          <nav className="grid gap-2 rounded-3xl border border-white/10 bg-[#0D1F2D]/95 backdrop-blur-xl p-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
