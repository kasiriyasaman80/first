import { MARQUEE_TAGS } from '../data/portfolioData';

export function MarqueeStrip() {
  const items = [...MARQUEE_TAGS, ...MARQUEE_TAGS];

  return (
    <section
      aria-label="مهارت‌ها و حوزه‌های فعالیت"
      className="marquee-wrapper relative w-full overflow-hidden border-b border-white/[0.08] bg-white/[0.02] py-4 sm:py-5 backdrop-blur-md"
      dir="ltr"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((groupIdx) => (
          <div
            key={groupIdx}
            className="flex shrink-0 items-center gap-8 sm:gap-12 pe-8 sm:pe-12"
            aria-hidden={groupIdx === 1}
          >
            {items.map((tag, idx) => (
              <div key={`${groupIdx}-${idx}`} className="flex items-center gap-8 sm:gap-12">
                <span className="font-tech text-xs sm:text-[13px] font-medium tracking-[0.14em] text-white/65 transition-colors duration-200 hover:text-[#67E8F9] whitespace-nowrap">
                  {tag}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[10px] text-white/25 select-none"
                >
                  /
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
