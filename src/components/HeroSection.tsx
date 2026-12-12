import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownLeft } from 'lucide-react';
import { PAGE_INTRO_BADGE } from '../data/portfolioData';
import { LiquidWaveShaderCanvas } from './LiquidWaveShaderCanvas';

const LINE_ONE_WORDS = ['خلق', 'حرکت،', 'وب‌سایت‌های', 'زنده'];
const LINE_TWO_WORDS = ['و', 'آموزش', 'هوش', 'مصنوعی', 'به', 'نسل', 'جدید'];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [cursorCoords, setCursorCoords] = useState({ x: 24, y: 52, active: false });

  const handleMouseMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setCursorCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      id="top"
      onPointerMove={handleMouseMove}
      onPointerLeave={() => setCursorCoords((prev) => ({ ...prev, active: false }))}
      className="relative w-full min-h-[650px] sm:min-h-[710px] overflow-hidden border-b border-white/10"
    >
      {/* Full-bleed Always-Playing Mouse-Reactive Shader Behind Navbar & Text */}
      <div className="absolute inset-0">
        <LiquidWaveShaderCanvas />
      </div>

      {/* Interactive Pointer Ripple Halo Following Cursor on the Wave Canvas */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500"
          style={{
            left: `${cursorCoords.x}%`,
            top: `${cursorCoords.y}%`,
            width: '320px',
            height: '320px',
            opacity: cursorCoords.active ? 0.55 : 0.2,
            background:
              'radial-gradient(circle, rgba(103,232,249,0.22) 0%, rgba(167,139,250,0.12) 42%, transparent 72%)',
          }}
        />
      )}

      {/* Subtle Bottom Fade into Page Ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06060A] to-transparent"
      />

      {/* Foreground Page Introduction (Separated from Personal Bio) */}
      <div className="relative z-10 mx-auto flex min-h-[650px] sm:min-h-[710px] max-w-[1280px] flex-col justify-end px-4 sm:px-6 lg:px-10 pt-28 sm:pt-36 pb-12 sm:pb-16">
        <div className="max-w-3xl">
          <div className="liquid-glass-pill mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold text-white/90">
            <span className="h-2 w-2 rounded-full bg-[#67E8F9] shadow-[0_0_12px_#67E8F9]" />
            <span>{PAGE_INTRO_BADGE}</span>
          </div>

          <h1 className="text-balance text-[2rem] sm:text-[2.75rem] lg:text-[3.35rem] font-black leading-[1.38] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
            <span className="block bg-gradient-to-l from-white via-[#C4B5FD] to-[#67E8F9] bg-clip-text text-transparent">
              {LINE_ONE_WORDS.map((word, idx) => (
                <span
                  key={`l1-${word}-${idx}`}
                  className="inline-block overflow-hidden align-bottom me-[0.26em] pb-1"
                >
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="block text-white">
              {LINE_TWO_WORDS.map((word, idx) => (
                <span
                  key={`l2-${word}-${idx}`}
                  className="inline-block overflow-hidden align-bottom me-[0.26em] pb-1"
                >
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: (LINE_ONE_WORDS.length + idx) * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm sm:text-base lg:text-[17px] leading-[1.9] text-white/80">
            اینجا دفتر کارِ آزمایشی یاس است؛ فضایی برای تمرین و ساخت ویدیوهای موشن‌گرافیک، طراحی
            صفحات وب با ابزارهای هوش مصنوعی و اشتراک‌گذاری مسیر آموزش مبانی AI به کودکان و
            نوجوانان.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#works"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs sm:text-sm font-extrabold text-[#06060A] shadow-[0_12px_32px_rgba(139,92,246,0.28)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#F4F4F7]"
            >
              <span>مشاهده کارهای تمرینی</span>
              <ArrowDownLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#about"
              className="liquid-glass-pill inline-flex items-center justify-center rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:bg-white/12 hover:border-white/30"
            >
              معرفی طراح
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
