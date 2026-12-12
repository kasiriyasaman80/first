import { useEffect, useState } from 'react';
import { ArrowUpLeft, Pause, Play, X } from 'lucide-react';
import { CaseStudy, ThemeMode } from '../types/portfolio';
import { ProjectCanvas } from './ProjectCanvas';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  theme: ThemeMode;
  onClose: () => void;
  onRequestSimilar: (categoryLabel: string) => void;
}

export function CaseStudyModal({
  project,
  theme,
  onClose,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const [selectedFrame, setSelectedFrame] = useState<0 | 1 | 2 | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Reset stage state whenever a new project is opened
  useEffect(() => {
    setSelectedFrame(null);
    setIsPaused(false);
  }, [project?.id]);

  // Body scroll lock & Escape handler
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeStyleframeObj =
    selectedFrame !== null
      ? project.styleframes.find((sf) => sf.frameIndex === selectedFrame)
      : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Editorial Slide-Over Case Study Drawer */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-3xl flex-col overflow-y-auto border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--fg-primary)] shadow-2xl"
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] px-5 sm:px-8 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-fa">{project.yearFa}</span>
              <span aria-hidden="true">·</span>
              <span className="font-tech text-[11px]">{project.fps}</span>
            </div>
            <h2
              id="case-study-title"
              className="mt-0.5 text-base sm:text-lg font-extrabold truncate"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن کیس‌استادی"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-primary)] transition-colors hover:border-[var(--border-strong)] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex flex-col gap-9 px-5 sm:px-8 py-6 sm:py-8">
          {/* Interactive Canvas Preview Stage */}
          <div>
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <ProjectCanvas
                sceneId={project.sceneId}
                theme={theme}
                paused={isPaused}
                styleframe={selectedFrame}
              />

              {/* Preview Controls Overlay */}
              <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {selectedFrame === null ? (
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#09090B]/75 px-3 py-1.5 text-xs font-semibold text-[#F5F3EE] border border-white/15 backdrop-blur-sm transition-colors hover:bg-[#09090B]"
                    >
                      {isPaused ? (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>ادامه حرکت</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-3.5 h-3.5 fill-current" />
                          <span>توقف فریم</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedFrame(null)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-bold text-[var(--accent-fg)]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>بازگشت به حلقه زنده</span>
                    </button>
                  )}
                </div>

                <span className="font-tech text-[11px] px-2.5 py-1 rounded bg-[#09090B]/70 text-[#F5F3EE] border border-white/10 backdrop-blur-sm">
                  {activeStyleframeObj ? activeStyleframeObj.timecode : `LIVE LOOP · ${project.duration}`}
                </span>
              </div>
            </div>

            {activeStyleframeObj && (
              <p className="mt-3 text-xs sm:text-[13px] text-[var(--fg-secondary)]">
                <strong className="text-[var(--fg-primary)]">{activeStyleframeObj.label}:</strong>{' '}
                {activeStyleframeObj.caption}
              </p>
            )}
          </div>

          {/* 3 Visual Styleframe Thumbnails */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[var(--fg-primary)]">
                استایل‌فریم‌های کلیدی (Styleframes)
              </h3>
              <span className="text-xs text-[var(--fg-muted)]">
                برای بزرگ‌نمایی روی هر فریم کلیک کنید
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {project.styleframes.map((sf) => {
                const isSelected = selectedFrame === sf.frameIndex;
                return (
                  <button
                    key={sf.id}
                    type="button"
                    onClick={() =>
                      setSelectedFrame(isSelected ? null : sf.frameIndex)
                    }
                    className={`group flex flex-col text-right rounded-xl border p-2 transition-all duration-200 ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                        : 'border-[var(--border-subtle)] bg-transparent hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-lg bg-[var(--bg-surface)]">
                      <ProjectCanvas
                        sceneId={project.sceneId}
                        theme={theme}
                        styleframe={sf.frameIndex}
                      />
                      <span className="font-tech absolute bottom-1.5 left-1.5 text-[10px] px-1.5 py-0.5 rounded bg-[#09090B]/70 text-[#F5F3EE]">
                        {sf.timecode}
                      </span>
                    </div>
                    <span className="mt-2 text-xs font-semibold text-[var(--fg-primary)] line-clamp-1">
                      {sf.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Meta Grid (Role & Software Stack) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[var(--border-subtle)] py-6">
            <div>
              <h3 className="text-xs font-semibold text-[var(--fg-muted)] mb-2">
                نقش شما در پروژه
              </h3>
              <p className="text-sm sm:text-[15px] font-semibold text-[var(--fg-primary)]">
                {project.role}
              </p>
              <p className="mt-1 text-xs text-[var(--fg-secondary)]">
                کارفرما: {project.client}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[var(--fg-muted)] mb-2">
                نرم‌افزارها و ابزارهای اجرا
              </h3>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-[var(--fg-primary)]">
                {project.softwareStack.map((tool, index) => (
                  <span key={tool} className="inline-flex items-center gap-3">
                    <span className="font-tech text-xs sm:text-[13px]">{tool}</span>
                    {index < project.softwareStack.length - 1 && (
                      <span aria-hidden="true" className="text-[var(--fg-muted)]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Concept & Challenge */}
          <div className="grid grid-cols-1 gap-6">
            <div>
              <h3 className="text-base font-bold text-[var(--fg-primary)] mb-2.5">
                کانسپت و چالش پروژه
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.85] text-[var(--fg-secondary)]">
                {project.concept}
              </p>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.85] text-[var(--fg-secondary)]">
                {project.challenge}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[var(--fg-primary)] mb-3">
                خروجی‌های تحویل‌شده
              </h3>
              <ul className="space-y-2 text-sm text-[var(--fg-secondary)]">
                {project.deliverables.map((item, idx) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-tech text-xs text-[var(--accent)] mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer CTA inside Drawer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 pb-2">
            <div>
              <p className="text-sm font-bold text-[var(--fg-primary)]">
                پروژه‌ای با حال‌وهوای مشابه در ذهن دارید؟
              </p>
              <p className="text-xs text-[var(--fg-muted)] mt-0.5">
                زمان‌بندی و جزئیات اولیه را ارسال کنید تا ظرف ۲۴ ساعت پاسخ دهم.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRequestSimilar(project.category)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-fg)] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
            >
              <span>سفارش پروژه مشابه</span>
              <ArrowUpLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
