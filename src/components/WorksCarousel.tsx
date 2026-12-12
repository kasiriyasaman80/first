import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpLeft } from 'lucide-react';
import { CONCEPT_PROJECTS } from '../data/portfolioData';
import { CaseStudy } from '../types/portfolio';
import { LiquidGlassCard } from './LiquidGlassCard';

interface WorksCarouselProps {
  onSelectProject: (project: CaseStudy) => void;
  pauseAutoPlay?: boolean;
}

const AUTOPLAY_INTERVAL_MS = 1000;
const SLIDE_DURATION_MS = 760;
const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toPersianDigits(num: number): string {
  return String(num)
    .padStart(2, '0')
    .replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

function CardArtwork({ project }: { project: CaseStudy }) {
  if (project.visualType === 'image' && project.imageSrc) {
    return (
      <img
        src={project.imageSrc}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/glass:scale-[1.06]"
        loading="lazy"
      />
    );
  }

  if (project.visualType === 'landing-ui') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center gap-3.5 bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.28),rgba(139,92,246,0.20),#090910_82%)] p-5"
      >
        <div className="w-24 sm:w-28 rounded-2xl border border-[#C4B5FD]/35 bg-[#A78BFA]/15 p-3 backdrop-blur-xl shadow-xl transition-transform duration-500 ease-out group-hover/glass:-translate-y-2 group-hover/glass:translate-x-1">
          <div className="mb-3 h-6 w-6 rounded-full bg-gradient-to-br from-[#67E8F9] to-[#A78BFA]" />
          <div className="mb-2 h-2 w-4/5 rounded-full bg-white/50" />
          <div className="h-1.5 w-3/5 rounded-full bg-white/20" />
        </div>
        <div className="w-44 sm:w-52 rounded-2xl border border-white/25 bg-white/[0.08] p-3.5 backdrop-blur-xl shadow-2xl transition-transform duration-500 ease-out group-hover/glass:translate-y-1">
          <div className="mb-3 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <div className="mb-2 h-2.5 w-3/4 rounded-full bg-white/45" />
          <div className="mb-3.5 h-1.5 w-1/2 rounded-full bg-white/20" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-10 rounded-lg border border-white/15 bg-white/10" />
            <div className="h-10 rounded-lg border border-white/15 bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_70%_40%,rgba(244,114,182,0.22),rgba(99,102,241,0.24),#090910_85%)] p-6"
    >
      <div className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-white/15" />
      <div className="relative flex items-center justify-center">
        <div className="flex h-24 w-36 sm:h-28 sm:w-44 -rotate-6 translate-x-4 items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-br from-white/15 to-white/[0.03] px-3 text-center text-sm sm:text-base font-black text-white shadow-2xl backdrop-blur-lg transition-transform duration-500 ease-out group-hover/glass:-rotate-3 group-hover/glass:scale-[1.04]">
          تایپوگرافی + قاب
        </div>
        <div className="flex h-20 w-28 sm:h-24 sm:w-32 rotate-6 -translate-x-4 translate-y-3 flex-col items-center justify-center gap-2 rounded-2xl border border-[#67E8F9]/45 bg-gradient-to-br from-[#67E8F9]/25 to-[#A78BFA]/10 p-3 shadow-2xl backdrop-blur-lg transition-transform duration-500 ease-out group-hover/glass:rotate-3 group-hover/glass:translate-y-1">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/15 text-[10px] text-white">
            16:9
          </span>
          <span className="h-1.5 w-3/4 rounded-full bg-white/45" />
          <span className="h-1 w-1/2 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

const EXTENDED_PROJECTS = [
  ...CONCEPT_PROJECTS,
  ...CONCEPT_PROJECTS,
  ...CONCEPT_PROJECTS,
];

export function WorksCarousel({
  onSelectProject,
  pauseAutoPlay = false,
}: WorksCarouselProps) {
  const total = CONCEPT_PROJECTS.length;
  const prefersReduced = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);

  // Start on middle copy index 1 (Motion Graphics card)
  const [trackIdx, setTrackIdx] = useState(total + 1);
  const [disableTransition, setDisableTransition] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const updateWidth = () => setViewportWidth(el.clientWidth || 1280);
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      setDisableTransition(false);
      setTrackIdx((curr) => {
        const next = curr + delta;
        return Math.max(0, Math.min(EXTENDED_PROJECTS.length - 1, next));
      });
    },
    [],
  );

  const goPrev = useCallback(() => stepBy(-1), [stepBy]);
  const goNext = useCallback(() => stepBy(1), [stepBy]);

  // Smooth 1-second continuous sliding (Option A), pausing politely when hovered or modal is open
  useEffect(() => {
    if (prefersReduced || isHovered || pauseAutoPlay) return;
    const timer = window.setInterval(() => {
      stepBy(1);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isHovered, pauseAutoPlay, stepBy]);

  // Invisible wrap back to middle copy without visual jump
  const normalizeTrackIfNeeded = useCallback(() => {
    if (trackIdx < total || trackIdx >= total * 2) {
      setDisableTransition(true);
      setTrackIdx((curr) => {
        if (curr >= total * 2) return curr - total;
        if (curr < total) return curr + total;
        return curr;
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDisableTransition(false);
        });
      });
    }
  }, [trackIdx, total]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
    normalizeTrackIfNeeded();
  };

  // Fallback wrap safety if reduced motion or tab switch skips transitionend
  useEffect(() => {
    if (trackIdx >= total && trackIdx < total * 2) return;
    const safety = window.setTimeout(normalizeTrackIfNeeded, SLIDE_DURATION_MS + 60);
    return () => window.clearTimeout(safety);
  }, [trackIdx, total, normalizeTrackIfNeeded]);

  const isDesktop = viewportWidth >= 1024;
  const gap = isDesktop ? 24 : 16;
  const slotWidth = isDesktop
    ? Math.min(560, Math.round(viewportWidth * 0.44))
    : Math.round(viewportWidth * 0.84);
  const centerOffset = (viewportWidth - slotWidth) / 2;
  const trackX = centerOffset - trackIdx * (slotWidth + gap);

  const activeDotIndex = ((trackIdx % total) + total) % total;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta > 0) goPrev();
    else goNext();
  };

  return (
    <section
      id="works"
      aria-roledescription="carousel"
      aria-label="نمونه‌کارهای تمرینی"
      className="scroll-mt-24 relative py-10 sm:py-16"
    >
      <h2 className="sr-only">نمونه‌کارهای تمرینی</h2>
      {/* Continuous Sliding Viewport (dir="ltr" strictly for predictable X translation) */}
      <div
        ref={viewportRef}
        dir="ltr"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsHovered(true)}
        onBlurCapture={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="group/carousel relative mx-auto max-w-[1440px] overflow-hidden py-4 select-none"
      >
        {/* Edge Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 z-20 w-24 bg-gradient-to-l from-[#06060A] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 z-20 w-24 bg-gradient-to-r from-[#06060A] to-transparent"
        />

        {/* Transparent, near-invisible flanking arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="اسلاید قبلی"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-transparent text-white/10 opacity-0 transition-all duration-300 group-hover/carousel:opacity-55 hover:!opacity-100 hover:border-white/20 hover:bg-white/[0.06] hover:text-white hover:backdrop-blur-md focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9]"
        >
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="اسلاید بعدی"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-transparent text-white/10 opacity-0 transition-all duration-300 group-hover/carousel:opacity-55 hover:!opacity-100 hover:border-white/20 hover:bg-white/[0.06] hover:text-white hover:backdrop-blur-md focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Continuous Horizontal Track */}
        <div
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          className="flex items-center will-change-transform"
          style={{
            gap: `${gap}px`,
            transform: `translate3d(${trackX}px, 0, 0)`,
            transition: disableTransition
              ? 'none'
              : `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          }}
        >
          {EXTENDED_PROJECTS.map((project, idx) => {
            const isActive = idx === trackIdx;
            return (
              <div
                key={`slide-${idx}-${project.id}`}
                dir="rtl"
                className="shrink-0"
                style={{
                  width: `${slotWidth}px`,
                  transform: `scale(${isActive ? 1.03 : 0.92})`,
                  opacity: isActive ? 1 : 0.8,
                  transition: disableTransition
                    ? 'none'
                    : `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${SLIDE_DURATION_MS}ms ease`,
                  zIndex: isActive ? 10 : 1,
                }}
              >
                <LiquidGlassCard featured={isActive} className="p-3.5 sm:p-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (isActive) onSelectProject(project);
                      else stepBy(idx - trackIdx);
                    }}
                    className="w-full text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9] rounded-2xl"
                  >
                    <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A12]">
                      <CardArtwork project={project} />

                      <span className="absolute top-3 right-3 rounded-full border border-white/20 bg-[#06060A]/80 px-3 py-1 text-[11px] font-semibold text-white/95 backdrop-blur-md">
                        {project.badgeLabel}
                      </span>

                      {project.durationBadge && (
                        <span className="font-tech absolute top-3 left-3 rounded-full border border-white/25 bg-[#06060A]/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                          {project.durationBadge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 px-1 pb-1">
                      <div className="min-w-0">
                        <h3
                          className={`font-extrabold text-white truncate transition-colors group-hover/glass:text-[#67E8F9] ${
                            isActive ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs text-white/80 line-clamp-1">
                          {project.summary}
                        </p>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'border-white/30 bg-white text-[#06060A] group-hover/glass:scale-105'
                            : 'border-white/15 bg-white/10 text-white'
                        }`}
                      >
                        <ArrowUpLeft className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                </LiquidGlassCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Minimal Pagination Dots (28x28 hit area) */}
      <div className="mt-3 flex items-center justify-center gap-1">
        {CONCEPT_PROJECTS.map((project, idx) => {
          const active = idx === activeDotIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                setDisableTransition(false);
                setTrackIdx(total + idx);
              }}
              aria-label={`رفتن به اسلاید ${toPersianDigits(idx + 1)}: ${project.title}`}
              className="flex min-h-[28px] min-w-[28px] items-center justify-center p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9] rounded-full"
            >
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-7 bg-gradient-to-r from-[#C4B5FD] to-[#67E8F9]'
                    : 'w-1.5 bg-white/25 hover:bg-white/45'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
