import { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownLeft, Play } from 'lucide-react';
import { ThemeMode } from '../types/portfolio';
import { ShowreelCanvas } from './ShowreelCanvas';

interface HeroSectionProps {
  theme: ThemeMode;
  onOpenShowreel: () => void;
}

const HEADLINE_WORDS = ['طراحی', 'حرکت،', 'ریتم', 'و', 'هویت', 'بصری', 'زنده'];

export function HeroSection({ theme, onOpenShowreel }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [timecode, setTimecode] = useState('00:00:14:22');
  const [magOffset, setMagOffset] = useState({ x: 0, y: 0 });
  const magAreaRef = useRef<HTMLButtonElement | null>(null);

  const handleTimecodeTick = useCallback((tc: string) => {
    setTimecode(tc);
  }, []);

  const handleMagneticMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || !magAreaRef.current) return;
    const rect = magAreaRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setMagOffset({
      x: Math.max(-18, Math.min(18, dx * 0.28)),
      y: Math.max(-18, Math.min(18, dy * 0.28)),
    });
  };

  const resetMagnetic = () => setMagOffset({ x: 0, y: 0 });

  const isDark = theme === 'dark';

  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-20"
    >
      {/* Editorial Top Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10 sm:mb-12">
        <div className="lg:col-span-8">
          {/* Quiet unboxed availability line (no pulsing dots, no pill boxes) */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[var(--fg-secondary)]">
            <span className="text-[var(--accent)] font-bold">آماده همکاری پروژه‌ای</span>
            <span aria-hidden="true" className="text-[var(--fg-muted)]">
              •
            </span>
            <span className="tabular-fa text-[var(--fg-primary)] font-semibold">۱۴۰۴</span>
            <span aria-hidden="true" className="text-[var(--fg-muted)]">
              /
            </span>
            <span className="font-tech text-[11px] text-[var(--fg-muted)] tracking-wide">
              TEHRAN · REMOTE WORLDWIDE
            </span>
          </div>

          {/* Editorial Staggered Word-Reveal Persian Display Headline */}
          <h1 className="text-balance text-[2.25rem] sm:text-[3.1rem] lg:text-[4.15rem] font-extrabold leading-[1.2] tracking-tight text-[var(--fg-primary)]">
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom me-[0.26em] pb-1">
                <motion.span
                  className={`inline-block ${
                    word === 'زنده' ? 'text-[var(--accent)]' : ''
                  }`}
                  initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Concise Studio Lead Statement */}
        <div className="lg:col-span-4 flex flex-col gap-5 lg:pb-2">
          <p className="text-[15px] sm:text-base leading-[1.8] text-[var(--fg-secondary)]">
            خلق سیستم‌های حرکتی دقیق، موشن سه‌بعدی و تیتراژ برای برندهایی که به جای هیاهو، به دنبال
            ریتم ماندگار و امضای بصری متمایز هستند.
          </p>
          <div className="flex items-center gap-6 text-sm font-semibold">
            <a
              href="#works"
              className="group inline-flex items-center gap-1.5 text-[var(--fg-primary)] transition-colors hover:text-[var(--accent)]"
            >
              <span>مشاهده آثار برگزیده</span>
              <ArrowDownLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <span className="text-xs font-tech text-[var(--fg-muted)]">
              60FPS / 4K WORKFLOW
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Hero Showreel Stage */}
      <div
        id="showreel"
        className="scroll-mt-24 group relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10]"
      >
        {/* 60fps Live Procedural Motion Graphics Canvas */}
        <ShowreelCanvas
          theme={theme}
          isPlaying={true}
          chapterIndex={0}
          interactiveHover={true}
          onTimecodeTick={handleTimecodeTick}
          className="absolute inset-0"
        />

        {/* Top Broadcast Overlay Strip */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 sm:px-7 py-4 sm:py-5">
          <div className="flex items-center gap-3 text-xs font-medium">
            <span
              className={`font-tech text-[11px] sm:text-xs font-semibold tracking-wider ${
                isDark ? 'text-[#F5F3EE]' : 'text-[#121214]'
              }`}
            >
              SHOWREEL 2025
            </span>
            <span
              aria-hidden="true"
              className={isDark ? 'text-[#F5F3EE]/35' : 'text-[#121214]/35'}
            >
              /
            </span>
            <span
              className={`hidden sm:inline text-xs ${
                isDark ? 'text-[#F5F3EE]/75' : 'text-[#121214]/75'
              }`}
            >
              منتخب آثار حرکتی
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`font-tech text-[11px] sm:text-xs font-medium tracking-widest px-2.5 py-1 rounded-md border ${
                isDark
                  ? 'border-[#F5F3EE]/15 bg-[#09090B]/65 text-[#E6FF4B]'
                  : 'border-[#121214]/15 bg-[#F7F5F0]/75 text-[#121214]'
              } backdrop-blur-sm`}
            >
              {timecode}
            </span>
          </div>
        </div>

        {/* Center Magnetic Play Showreel Button */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <motion.button
            ref={magAreaRef}
            type="button"
            onClick={onOpenShowreel}
            onPointerMove={handleMagneticMove}
            onPointerLeave={resetMagnetic}
            animate={{ x: magOffset.x, y: magOffset.y }}
            transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.6 }}
            aria-label="پخش تمام‌صفحه شورریل ۱۴۰۴"
            className={`group/play relative flex items-center gap-3.5 rounded-full px-6 sm:px-8 py-4 sm:py-4.5 border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              isDark
                ? 'border-[#F5F3EE]/25 bg-[#09090B]/75 text-[#F5F3EE] hover:border-[#E6FF4B] hover:bg-[#09090B]/90'
                : 'border-[#121214]/25 bg-[#F7F5F0]/85 text-[#121214] hover:border-[#FF4D29] hover:bg-[#FAF8F4]'
            } backdrop-blur-md shadow-xl`}
          >
            <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] transition-transform duration-200 group-hover/play:scale-105">
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current translate-x-[1px]" />
            </span>
            <span className="flex flex-col items-start text-right">
              <span className="text-sm sm:text-base font-bold leading-tight whitespace-nowrap">
                پخش شورریل ۱۴۰۴
              </span>
              <span
                className={`font-tech text-[11px] leading-tight mt-0.5 ${
                  isDark ? 'text-[#F5F3EE]/65' : 'text-[#121214]/65'
                }`}
              >
                01:12 · 4 CHAPTERS
              </span>
            </span>
          </motion.button>
        </div>

        {/* Bottom Subtle Metadata Scrim */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 sm:px-7 py-4 ${
            isDark
              ? 'bg-gradient-to-t from-[#09090B]/80 via-[#09090B]/30 to-transparent text-[#F5F3EE]/80'
              : 'bg-gradient-to-t from-[#EAE5DA]/90 via-[#EAE5DA]/45 to-transparent text-[#121214]/80'
          }`}
        >
          <div className="flex items-center gap-2.5 text-xs">
            <span>هویت حرکتی</span>
            <span aria-hidden="true">·</span>
            <span>موشن ۳D</span>
            <span aria-hidden="true">·</span>
            <span>تیتراژ</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">موشن UI</span>
          </div>
          <span className="font-tech text-[11px] opacity-80">REC · 24FPS</span>
        </div>
      </div>
    </section>
  );
}
