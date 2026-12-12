import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { SHOWREEL_CHAPTERS, SHOWREEL_DURATION } from '../data/portfolioData';
import { ThemeMode } from '../types/portfolio';
import { formatTimecode, ShowreelCanvas } from './ShowreelCanvas';

interface ShowreelLightboxProps {
  isOpen: boolean;
  theme: ThemeMode;
  onClose: () => void;
}

export function ShowreelLightbox({ isOpen, theme, onClose }: ShowreelLightboxProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Determine current chapter from playback timestamp
  const activeChapter =
    SHOWREEL_CHAPTERS.find(
      (ch) => currentTime >= ch.startSec && currentTime < ch.endSec
    ) ?? SHOWREEL_CHAPTERS[SHOWREEL_CHAPTERS.length - 1];

  // Playback timer loop
  useEffect(() => {
    if (!isOpen) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt;
          return next >= SHOWREEL_DURATION ? 0 : next;
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, isPlaying]);

  // Body scroll lock & keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key.toLowerCase() === 'm') {
        setIsMuted((m) => !m);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  // Optional subtle Web Audio harmonic bed when user explicitly unmutes
  useEffect(() => {
    if (!isOpen || isMuted || !isPlaying) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.08);
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current && AudioCtx) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(ctx.destination);

        // Warm subtle fifth chord ambient drone
        const freqs = [110, 164.81, 220];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          osc.type = idx === 0 ? 'sine' : 'triangle';
          osc.frequency.value = f;
          filter.type = 'lowpass';
          filter.frequency.value = 420;
          osc.connect(filter);
          filter.connect(masterGain);
          osc.start();
        });

        audioCtxRef.current = ctx;
        gainNodeRef.current = masterGain;
      }

      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0.035, audioCtxRef.current.currentTime, 0.15);
      }
    } catch {
      // AudioContext unavailable in restricted environment; UI toggle remains clean
    }
  }, [isOpen, isMuted, isPlaying]);

  // Cleanup audio on close
  useEffect(() => {
    if (!isOpen && audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
      gainNodeRef.current = null;
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const progressPct = (currentTime / SHOWREEL_DURATION) * 100;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="پخش‌کننده تمام‌صفحه شورریل ۱۴۰۴"
      className="fixed inset-0 z-50 flex flex-col bg-[#070709]/96 text-[#F5F3EE] backdrop-blur-xl"
    >
      {/* Top Cinema Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-8 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-tech text-xs font-semibold text-[#E6FF4B] tracking-widest shrink-0">
            SHOWREEL 2025
          </span>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span className="text-sm font-semibold text-white truncate">
            {activeChapter.indexFa}. {activeChapter.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پخش‌کننده شورریل"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/12 whitespace-nowrap shrink-0 min-h-[38px]"
        >
          <span>بستن</span>
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Cinema Stage */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 min-h-0">
        <div className="relative w-full max-w-[1180px] aspect-[16/9] max-h-full overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0F] shadow-2xl">
          <ShowreelCanvas
            theme={theme}
            forceDarkStage={true}
            isPlaying={isPlaying}
            externalTimeSec={currentTime}
            chapterIndex={activeChapter.sceneIndex}
            interactiveHover={true}
          />

          {/* Overlay Chapter Title Watermark-Free Corner Info */}
          <div className="pointer-events-none absolute top-4 right-5 flex flex-col items-start">
            <span className="text-xs text-white/60">فصل {activeChapter.indexFa}</span>
            <span className="text-sm sm:text-base font-bold text-white">
              {activeChapter.title}
            </span>
          </div>

          <div className="pointer-events-none absolute top-4 left-5">
            <span className="font-tech text-xs text-[#E6FF4B] bg-black/55 px-2.5 py-1 rounded border border-white/10">
              {formatTimecode(currentTime, 24)}
            </span>
          </div>

          {/* Click surface to Play/Pause */}
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'توقف موقت' : 'ادامه پخش'}
            className="absolute inset-0 w-full h-full bg-transparent focus-visible:outline-none"
          />
        </div>
      </div>

      {/* Bottom Interactive Transport & Chapters Dock */}
      <div className="border-t border-white/10 bg-[#09090C]/95 px-4 sm:px-8 py-4 sm:py-5">
        <div className="mx-auto max-w-[1180px] flex flex-col gap-4">
          {/* Timeline Scrubber Row (LTR for natural video timeline direction) */}
          <div className="flex items-center gap-4" dir="ltr">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'توقف' : 'پخش'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] transition-transform hover:scale-105 shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current translate-x-[1px]" />
              )}
            </button>

            <span className="font-tech text-xs text-white/85 w-20 shrink-0">
              {formatTimecode(currentTime, 24)}
            </span>

            {/* Custom Scrubber with Chapter Marks */}
            <div className="relative flex-1 flex items-center h-6">
              <div className="absolute inset-x-0 h-1 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[var(--accent)]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              {SHOWREEL_CHAPTERS.slice(1).map((ch) => (
                <div
                  key={ch.id}
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-[2px] h-3 bg-white/40"
                  style={{ left: `${(ch.startSec / SHOWREEL_DURATION) * 100}%` }}
                />
              ))}
              <input
                type="range"
                min={0}
                max={SHOWREEL_DURATION}
                step={0.05}
                value={currentTime}
                aria-label="نوار زمان شورریل"
                onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
                className="reel-scrubber relative z-10 w-full cursor-pointer"
              />
            </div>

            <span className="font-tech text-xs text-white/50 hidden sm:inline w-20 text-right shrink-0">
              {formatTimecode(SHOWREEL_DURATION, 24)}
            </span>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'وصل صدای محیطی' : 'قطع صدا'}
              title={isMuted ? 'وصل صدای محیطی' : 'قطع صدا'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/12 shrink-0"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[var(--accent)]" />}
            </button>
          </div>

          {/* Interactive Chapters Selector */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {SHOWREEL_CHAPTERS.map((ch) => {
              const isActive = activeChapter.id === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setCurrentTime(ch.startSec + 0.1);
                    setIsPlaying(true);
                  }}
                  className={`flex flex-col items-start text-right rounded-xl border px-3.5 py-2.5 transition-all duration-200 ${
                    isActive
                      ? 'border-[var(--accent)] bg-white/10 text-white'
                      : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[var(--accent)]">{ch.indexFa}</span>
                    <span className="font-tech text-white/45">
                      00:{String(ch.startSec).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="mt-1 text-xs sm:text-[13px] font-semibold truncate w-full">
                    {ch.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
