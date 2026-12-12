import { useState } from 'react';
import { ArrowUpLeft, Menu, X } from 'lucide-react';
import { BRAND_NAME, GITHUB_URL, NAV_LINKS } from '../data/portfolioData';
import { MorphingLogo } from './MorphingLogo';

interface HeaderProps {
  onOpenInquiry: () => void;
}

export function Header({ onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none">
      <div className="mx-auto max-w-[1280px] pointer-events-auto">
        <div className="liquid-glass-pill flex items-center justify-between gap-4 rounded-full px-4 sm:px-6 py-2.5 sm:py-3">
          {/* Right Brand Logo ("یاس") */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9]"
          >
            <MorphingLogo className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <span className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-l from-white via-[#C4B5FD] to-[#67E8F9] bg-clip-text text-transparent">
              {BRAND_NAME}
            </span>
          </a>

          {/* Center RTL Links */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/75"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#67E8F9] after:scale-x-0 after:origin-right after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Left Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden md:inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white/85 border border-white/15 bg-white/5 transition-all duration-200 hover:bg-white/12 hover:text-white whitespace-nowrap"
            >
              ارسال پیام
            </button>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/25 px-4 py-2 text-xs font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:bg-white/20 hover:border-[#67E8F9]/60 whitespace-nowrap"
            >
              <span>گیت‌هاب من</span>
              <ArrowUpLeft className="w-3.5 h-3.5 text-[#67E8F9]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex lg:hidden items-center justify-center w-9 h-9 rounded-full border border-white/20 bg-white/8 text-white transition-colors hover:bg-white/15"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2.5 liquid-glass rounded-3xl p-4">
            <nav className="flex flex-col gap-1" aria-label="ناوبری موبایل">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 py-2.5 text-xs font-bold text-white"
              >
                <span>گیت‌هاب من</span>
                <ArrowUpLeft className="w-3.5 h-3.5 text-[#67E8F9]" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full rounded-xl bg-white py-2.5 text-xs font-extrabold text-[#06060A]"
              >
                ارسال پیام و همکاری
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
