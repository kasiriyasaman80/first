import { ArrowUpLeft, Check, Copy, Send } from 'lucide-react';
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CORE_SERVICES,
  SOCIAL_LINKS,
  TOOLS_STACK,
} from '../data/portfolioData';

interface AboutAndContactProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onOpenInquiry: () => void;
}

export function AboutAndContact({
  copiedEmail,
  onCopyEmail,
  onOpenInquiry,
}: AboutAndContactProps) {
  return (
    <>
      {/* About & Core Motion Services Section */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Concise Editorial Bio Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <p className="text-xs font-medium text-[var(--fg-muted)] mb-2">
                  ۰۲. معرفی و رویکرد طراحی
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--fg-primary)]">
                  درباره من
                </h2>
              </div>

              {/* Single-elevation bio card clearly marked as editable sample text */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
                <p className="text-xs font-semibold text-[var(--accent)] mb-3">
                  متن نمونه — آماده جایگزینی با بیوگرافی واقعی شما
                </p>
                <p className="text-sm sm:text-[15px] leading-[1.9] text-[var(--fg-primary)]">
                  طراح موشن گرافیک و کارگردان حرکت مستقل با بیش از ۶ سال تجربه در همکاری با استارتاپ‌های
                  تکنولوژی، استودیوهای برندینگ و رویدادهای فرهنگی. تمرکز من بر ساخت حرکت‌هایی است که
                  نه صرفاً تزئینی، بلکه بخشی جدایی‌ناپذیر از پیام و شخصیت برند باشند.
                </p>
                <p className="mt-4 text-sm leading-[1.85] text-[var(--fg-secondary)]">
                  از ایده‌پردازی اولیه و استوری‌بورد تا خروجی نهایی 4K و فایل‌های سبک تعاملی وب
                  (Lottie / Rive)، تمام جزئیات زمان‌بندی با دقت فریم‌به‌فریم طراحی می‌شوند.
                </p>

                <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-4 text-right">
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold tabular-fa text-[var(--fg-primary)]">
                      +۶ سال
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">تجربه تخصصی</p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold tabular-fa text-[var(--fg-primary)]">
                      +۴۸
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">پروژه تحویلی</p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold tabular-fa text-[var(--fg-primary)]">
                      ۱۴۰۴
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">ظرفیت باز</p>
                  </div>
                </div>
              </div>

              {/* Clean Typographic Tools Grid */}
              <div className="pt-2">
                <h3 className="text-xs font-semibold text-[var(--fg-muted)] mb-4">
                  جعبه ابزار و نرم‌افزارهای اصلی
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-3.5 border-t border-[var(--border-subtle)] pt-4">
                  {TOOLS_STACK.map((tool) => (
                    <div key={tool.name} className="flex flex-col">
                      <span className="font-tech text-xs sm:text-[13px] font-semibold text-[var(--fg-primary)]">
                        {tool.name}
                      </span>
                      <span className="mt-0.5 text-[11px] text-[var(--fg-muted)]">
                        {tool.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Core Motion Services Column */}
            <div className="lg:col-span-7">
              <div className="mb-6">
                <p className="text-xs font-medium text-[var(--fg-muted)] mb-2">
                  ۰۳. حوزه‌های همکاری
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--fg-primary)]">
                  خدمات تخصصی موشن گرافیک
                </h3>
              </div>

              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {CORE_SERVICES.map((service) => (
                  <div
                    key={service.numberFa}
                    className="group py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors"
                  >
                    <div className="sm:col-span-2 flex items-center justify-between sm:block">
                      <span className="text-sm font-bold tabular-fa text-[var(--accent)]">
                        {service.numberFa}
                      </span>
                      <span className="font-tech text-[11px] text-[var(--fg-muted)] sm:hidden">
                        {service.englishTag}
                      </span>
                    </div>

                    <div className="sm:col-span-10">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="text-base sm:text-lg font-bold text-[var(--fg-primary)] group-hover:text-[var(--accent)] transition-colors duration-200">
                          {service.title}
                        </h4>
                        <span className="hidden sm:inline font-tech text-[11px] text-[var(--fg-muted)] shrink-0">
                          {service.englishTag}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-[1.8] text-[var(--fg-secondary)] max-w-2xl">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section & Clean Editorial Footer */}
      <footer
        id="contact"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/45"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-14 sm:pb-20 border-b border-[var(--border-subtle)]">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[var(--fg-muted)] mb-3">
                ۰۴. شروع همکاری
              </p>
              <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] tracking-tight text-[var(--fg-primary)]">
                پروژه بعدی‌تان را به حرکت درآوریم
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-[1.8] text-[var(--fg-secondary)]">
                برای سفارش هویت حرکتی، فیلم معرفی محصول یا مشاوره طراحی موشن، ایمیل را کپی کنید یا
                از طریق فرم سریع، خلاصه پروژه را ارسال نمایید.
              </p>

              {/* Direct Actions: Copy Email + Quick Project Inquiry */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-fg)] transition-all duration-200 hover:opacity-90 active:scale-[0.98] whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>ارسال سریع سفارش پروژه</span>
                </button>

                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label={`کپی ایمیل ${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-3.5 text-sm font-semibold text-[var(--fg-primary)] transition-colors duration-200 hover:border-[var(--accent)] whitespace-nowrap"
                >
                  <span className="font-tech text-xs sm:text-sm">{CONTACT_EMAIL}</span>
                  {copiedEmail ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)]">
                      <Check className="w-4 h-4" />
                      <span>کپی شد</span>
                    </span>
                  ) : (
                    <Copy className="w-4 h-4 text-[var(--fg-muted)]" />
                  )}
                </button>
              </div>
            </div>

            {/* Clean Social Links List */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[var(--fg-muted)] mb-4">
                شبکه‌های اجتماعی و آرشیو آثار
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3.5 transition-colors duration-200 hover:border-[var(--accent)]"
                  >
                    <div className="flex flex-col text-right">
                      <span className="font-tech text-xs sm:text-sm font-semibold text-[var(--fg-primary)]">
                        {social.label}
                      </span>
                      <span className="font-tech text-[11px] text-[var(--fg-muted)] mt-0.5">
                        {social.handle}
                      </span>
                    </div>
                    <ArrowUpLeft className="w-4 h-4 text-[var(--fg-muted)] transition-all duration-200 group-hover:text-[var(--accent)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quiet Copyright Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--fg-muted)]">
            <p>
              © <span className="tabular-fa">۱۴۰۴</span> {BRAND_NAME} — تمامی حقوق محفوظ است.
            </p>
            <div className="flex items-center gap-4">
              <a href="#top" className="hover:text-[var(--fg-primary)] transition-colors">
                بازگشت به بالا
              </a>
              <span aria-hidden="true">·</span>
              <span className="font-tech text-[11px]">DESIGNED FOR MOTION</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
