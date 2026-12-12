import { ArrowUp, Check, Copy, Github, Send } from 'lucide-react';
import {
  BRAND_NAME,
  CONTACT_EMAIL_DISPLAY,
  GITHUB_HANDLE,
  GITHUB_REPO_URL,
  GITHUB_URL,
} from '../data/portfolioData';
import { MorphingLogo } from './MorphingLogo';

interface StudioFooterProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onOpenInquiry: () => void;
}

export function StudioFooter({
  copiedEmail,
  onCopyEmail,
  onOpenInquiry,
}: StudioFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-24 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-8 pb-10 sm:pb-12"
    >
      <div className="liquid-glass relative overflow-hidden rounded-[28px] px-6 sm:px-10 pt-9 sm:pt-11 pb-7">
        {/* Soft Ambient Bottom Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-[520px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.24)_0%,rgba(56,189,248,0.12)_48%,transparent_75%)] blur-2xl"
        />

        {/* Top Multi-Column Editorial Row */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 pb-8 border-b border-white/10">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#67E8F9] mb-2.5">
              ۰۴. همکاری و ارتباط مستقیم
            </p>
            <h2 className="text-balance text-2xl sm:text-3xl font-black leading-[1.45] text-white">
              بیایید با هم یک ایده تازه رو به حرکت و تصویر تبدیل کنیم
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-tech inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#67E8F9]/60 hover:bg-white/[0.14]"
              >
                <Github className="w-4 h-4 text-[#67E8F9]" />
                <span>{GITHUB_HANDLE}</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white/90 transition-all hover:border-white/30 hover:bg-white/10"
              >
                <span>{CONTACT_EMAIL_DISPLAY}</span>
                {copiedEmail ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#67E8F9]/20 px-2 py-0.5 text-[11px] font-bold text-[#67E8F9]">
                    <Check className="w-3 h-3" />
                    <span>کپی شد</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#67E8F9]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#67E8F9]">
                    <Copy className="w-3 h-3" />
                    <span>کپی سریع</span>
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-[#06060A] transition-transform hover:scale-[1.03]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ارسال پیام</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-white/70 mb-3.5">نقشه سایت</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#top" className="hover:text-[#67E8F9] transition-colors">
                  معرفی صفحه
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-[#67E8F9] transition-colors">
                  نمونه‌کارهای تمرینی
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#67E8F9] transition-colors">
                  معرفی طراح و مسیر رشد
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#67E8F9] transition-colors">
                  آموزش AI به بچه‌ها
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-white/70 mb-3.5">مسیرها و ارتباط</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#67E8F9] transition-colors"
                >
                  پروفایل GitHub
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#67E8F9] transition-colors"
                >
                  مخزن پروژه (first)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="hover:text-[#67E8F9] transition-colors"
                >
                  هماهنگی کلاس یا همکاری پروژه
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Yas Brand Signature Row */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <a href="#top" className="flex items-center gap-2.5 group">
            <MorphingLogo className="w-8 h-8 shrink-0" />
            <span className="text-xl sm:text-2xl font-black bg-gradient-to-l from-white via-[#C4B5FD] to-[#67E8F9] bg-clip-text text-transparent">
              {BRAND_NAME}
            </span>
          </a>

          <p className="text-xs text-white/70 text-center">
            <span className="tabular-fa">۱۴۰۴</span> • آزمایشگاه تمرین، موشن‌گرافیک و هوش مصنوعی
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-white/14"
          >
            <span>بازگشت به بالا</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#67E8F9]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
