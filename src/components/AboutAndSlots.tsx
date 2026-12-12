import { Plus, Sparkles, UserRound } from 'lucide-react';
import { CAPABILITIES, LEARNING_HIGHLIGHTS } from '../data/portfolioData';
import { LiquidGlassCard } from './LiquidGlassCard';

export function AboutAndSlots() {
  return (
    <section
      id="about"
      className="scroll-mt-24 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-8 sm:py-14 space-y-12 sm:space-y-16"
    >
      {/* Reserved Empty Slots Row (Portrait + Future Real Project) */}
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#C4B5FD]">
            ۰۲. جایگاه‌های آماده برای تکمیل تدریجی پورتفولیو
          </p>
          <span className="text-xs text-white/50">
            آماده برای جایگذاری عکس شخصی و اولین نمونه‌کار واقعی آینده
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Slot 1: Portrait Image Reserved Placeholder
              راهنمای جایگذاری: عکس خودت را در public/images/portrait.jpg بگذار و به جای این باکس نمایش بده */}
          <LiquidGlassCard className="border-dashed border-white/25 bg-white/[0.02]">
            <div className="flex min-h-[168px] items-center gap-5 p-6 sm:p-7">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.05]">
                <UserRound className="w-7 h-7 text-[#C4B5FD]" />
              </div>
              <div>
                <span className="inline-block rounded-full border border-[#C4B5FD]/30 bg-[#A78BFA]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#C4B5FD] mb-2">
                  جایگاه رزروشده
                </span>
                <h3 className="text-base font-extrabold text-white">
                  جای خالی پرتره شخصی
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-white/60">
                  این قاب کنار بخش «معرفی شخص» برای قرار گرفتن عکس پرتره خودت خالی و آماده نگه
                  داشته شده است.
                </p>
              </div>
            </div>
          </LiquidGlassCard>

          {/* Slot 2: Future Real Project Reserved Placeholder
              راهنمای جایگذاری: هنگام اضافه کردن پروژه واقعی، آیتم جدید را به CONCEPT_PROJECTS اضافه کن */}
          <LiquidGlassCard className="border-dashed border-white/25 bg-white/[0.02]">
            <div className="flex min-h-[168px] items-center gap-5 p-6 sm:p-7">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.05]">
                <Plus className="w-7 h-7 text-[#67E8F9]" />
              </div>
              <div>
                <span className="inline-block rounded-full border border-[#67E8F9]/30 bg-[#67E8F9]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#67E8F9] mb-2">
                  به‌زودی
                </span>
                <h3 className="text-base font-extrabold text-white">
                  جای خالی اولین نمونه‌کار واقعی
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-white/60">
                  آماده برای اضافه کردن تصویر، ویدیو و توضیحات اولین پروژه واقعی آینده بدون
                  به‌هم‌ریختگی چیدمان.
                </p>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>

      {/* Personal Bio (Separated from Page Intro) & 3 Capability Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Personal Bio Glass Panel */}
        <div className="lg:col-span-5">
          <LiquidGlassCard className="p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#67E8F9] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>۰۳. معرفی شخص — پشت این صفحه کیست؟</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white">
              طراح و مدرس ۲۵ ساله، هم‌مسیر با تمرین مداوم
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] leading-[1.9] text-white/80">
              پشت «یاس»، مهندس کامپیوتری ۲۵ ساله است که کنجکاوی در حوزه‌های مختلف کمکش کرده از هر
              شاخه‌ای سررشته‌ای بگیرد؛ همین کنجکاوی مسیرش را به سمت خلق ویدیوهای موشن‌گرافیک و
              ساخت سایت با ابزارهای هوش مصنوعی باز کرده است.
            </p>

            <p className="mt-3 text-sm leading-[1.9] text-white/65">
              اینجا با این باور ساخته شده که چه یک تامنیل ساده بسازیم و چه یک سایت کامل، تمرین
              مداوم کیفیت را جلو می‌برد. کنار طراحی و موشن، به‌صورت پاره‌وقت مبانی هوش مصنوعی به
              بچه‌ها تدریس می‌شود و یادگیری زبان انگلیسی هم ادامه دارد.
            </p>

            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4">
              {LEARNING_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] text-white/50">{item.label}</p>
                  <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </LiquidGlassCard>
        </div>

        {/* 3 Liquid Glass Capability Cards */}
        <div className="lg:col-span-7 space-y-4">
          {CAPABILITIES.map((pillar) => (
            <LiquidGlassCard key={pillar.numberFa} className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-3">
                  <span className="tabular-fa text-xs font-extrabold text-[#67E8F9] rounded-full border border-[#67E8F9]/30 bg-[#67E8F9]/10 px-2.5 py-0.5">
                    {pillar.numberFa}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white group-hover/glass:text-[#67E8F9] transition-colors">
                    {pillar.title}
                  </h3>
                </div>
                <span className="font-tech text-[11px] text-white/45 shrink-0">
                  {pillar.englishTag}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-[1.85] text-white/70">
                {pillar.description}
              </p>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
