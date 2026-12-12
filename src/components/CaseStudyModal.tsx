import { useEffect, useState } from 'react';
import { ArrowUpLeft, Pause, Play, X } from 'lucide-react';
import { CaseStudy } from '../types/portfolio';
import { ProjectCanvas } from './ProjectCanvas';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onRequestSimilar: (categoryLabel: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const [selectedFrame, setSelectedFrame] = useState<0 | 1 | 2 | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setSelectedFrame(null);
    setIsPaused(false);
  }, [project?.id]);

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
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-3xl flex-col overflow-y-auto border-r border-white/15 bg-[#0A0A12]/95 text-white shadow-2xl backdrop-blur-2xl"
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0A0A12]/85 px-5 sm:px-8 py-4 backdrop-blur-xl">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-white/55">
              <span className="text-[#67E8F9] font-semibold">{project.badgeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-fa">{project.yearFa}</span>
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
            aria-label="بستن جزئیات پروژه"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/35 hover:bg-white/12 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex flex-col gap-8 px-5 sm:px-8 py-6 sm:py-8">
          {/* Interactive Visual Stage */}
          <div>
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 bg-[#06060A]">
              {selectedFrame === null && project.visualType === 'image' && project.imageSrc ? (
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProjectCanvas
                  sceneId={project.sceneId}
                  theme="dark"
                  paused={isPaused}
                  styleframe={selectedFrame}
                />
              )}

              <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {selectedFrame === null && project.visualType !== 'image' ? (
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#06060A]/80 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/20 backdrop-blur-md hover:bg-[#06060A]"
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
                  ) : selectedFrame !== null ? (
                    <button
                      type="button"
                      onClick={() => setSelectedFrame(null)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#06060A]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>بازگشت به نمای اصلی</span>
                    </button>
                  ) : null}
                </div>

                <span className="font-tech text-[11px] px-3 py-1 rounded-full bg-[#06060A]/75 text-white border border-white/15 backdrop-blur-md">
                  {activeStyleframeObj ? activeStyleframeObj.timecode : 'CONCEPT PREVIEW'}
                </span>
              </div>
            </div>

            {activeStyleframeObj && (
              <p className="mt-3 text-xs sm:text-[13px] text-white/75">
                <strong className="text-white">{activeStyleframeObj.label}:</strong>{' '}
                {activeStyleframeObj.caption}
              </p>
            )}
          </div>

          {/* 3 Interactive Frame Previews */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">
                فریم‌های کلیدی و حالات حرکت
              </h3>
              <span className="text-xs text-white/50">
                برای بررسی روی هر فریم کلیک کنید
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {project.styleframes.map((sf) => {
                const isSelected = selectedFrame === sf.frameIndex;
                return (
                  <button
                    key={sf.id}
                    type="button"
                    onClick={() => setSelectedFrame(isSelected ? null : sf.frameIndex)}
                    className={`group flex flex-col text-right rounded-2xl border p-2 transition-all duration-200 ${
                      isSelected
                        ? 'border-[#67E8F9] bg-white/[0.08]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-[#06060A]">
                      <ProjectCanvas
                        sceneId={project.sceneId}
                        theme="dark"
                        styleframe={sf.frameIndex}
                      />
                      <span className="font-tech absolute bottom-1.5 left-1.5 text-[10px] px-1.5 py-0.5 rounded bg-[#06060A]/80 text-white">
                        {sf.timecode}
                      </span>
                    </div>
                    <span className="mt-2 text-xs font-semibold text-white line-clamp-1">
                      {sf.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Meta Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-white/10 py-6">
            <div>
              <h3 className="text-xs font-semibold text-white/50 mb-2">
                نقش در پروژه
              </h3>
              <p className="text-sm sm:text-[15px] font-semibold text-white">
                {project.role}
              </p>
              <p className="mt-1 text-xs text-white/60">{project.client}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white/50 mb-2">
                ابزارها و رویکرد
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white">
                {project.softwareStack.map((tool) => (
                  <span
                    key={tool}
                    className="font-tech rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Concept & Deliverables */}
          <div className="grid grid-cols-1 gap-6">
            <div>
              <h3 className="text-base font-bold text-white mb-2.5">
                ایده و هدف این تمرین
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.85] text-white/75">
                {project.concept}
              </p>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.85] text-white/70">
                {project.challenge}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-3">
                موارد تمرینی و خروجی‌ها
              </h3>
              <ul className="space-y-2 text-sm text-white/75">
                {project.deliverables.map((item, idx) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-tech text-xs text-[#67E8F9] mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer CTA inside Drawer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6 pb-2">
            <div>
              <p className="text-sm font-bold text-white">
                ایده مشابهی برای پروژه یا همکاری دارید؟
              </p>
              <p className="text-xs text-white/55 mt-0.5">
                پیام کوتاهی بفرستید تا درباره‌اش صحبت کنیم.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRequestSimilar(project.category)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#06060A] transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
            >
              <span>ارسال پیام همکاری</span>
              <ArrowUpLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
