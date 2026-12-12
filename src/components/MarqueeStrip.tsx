import { MARQUEE_TAGS } from '../data/portfolioData';

export function MarqueeStrip() {
  // Duplicate items twice for a seamless 50% translate loop
  const items = [...MARQUEE_TAGS, ...MARQUEE_TAGS];

  return (
    <section
      aria-label="تخصص‌ها و ابزارهای حرکتی"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-4 sm:py-5"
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
                <span className="font-tech text-xs sm:text-[13px] font-medium tracking-[0.14em] text-[var(--fg-secondary)] transition-colors duration-200 hover:text-[var(--accent)] whitespace-nowrap">
                  {tag}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[10px] text-[var(--fg-muted)] select-none"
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
