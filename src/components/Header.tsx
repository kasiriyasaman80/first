import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND_NAME, NAV_LINKS } from '../data/portfolioData';
import { ThemeMode } from '../types/portfolio';
import { MorphingLogo } from './MorphingLogo';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenInquiry: () => void;
}

export function Header({ theme, onToggleTheme, onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = theme === 'dark';

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-300"
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1280px] items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Animated Morphing Logo + Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[var(--fg-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md py-1"
        >
          <MorphingLogo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <span className="text-sm sm:text-[15px] font-bold tracking-tight whitespace-nowrap shrink-0">
            {BRAND_NAME}
          </span>
        </a>

        {/* Zone 2: Clean RTL Text Navigation Links */}
        <nav
          aria-label="ناوبری اصلی"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--fg-secondary)]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[var(--fg-primary)] after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[var(--accent)] after:scale-x-0 after:origin-right after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:text-[var(--fg-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Dual-Theme Switcher + Primary Project CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'تغییر به تم ادیتوریال روشن' : 'تغییر به تم سینمایی تیره'}
            title={isDark ? 'تغییر به تم ادیتوریال روشن' : 'تغییر به تم سینمایی تیره'}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--fg-primary)] transition-all duration-200 hover:border-[var(--border-strong)] whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {isDark ? (
              <>
                <Moon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                <span className="hidden sm:inline">سینمایی تیره</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                <span className="hidden sm:inline">ادیتوریال روشن</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-xs sm:text-[13px] font-bold text-[var(--accent-fg)] transition-all duration-200 hover:opacity-90 active:scale-[0.98] whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-[var(--bg-canvas)]"
          >
            رزرو پروژه
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="ناوبری موبایل">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-surface)] transition-colors"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full rounded-lg bg-[var(--accent)] py-3 text-sm font-bold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              رزرو پروژه
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
