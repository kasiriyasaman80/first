import { useState } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { CASE_STUDIES, CATEGORIES } from '../data/portfolioData';
import { CaseStudy, ProjectCategory, ThemeMode } from '../types/portfolio';
import { ProjectCanvas } from './ProjectCanvas';

interface SelectedWorksProps {
  theme: ThemeMode;
  onSelectProject: (project: CaseStudy) => void;
}

interface ProjectCardProps {
  project: CaseStudy;
  theme: ThemeMode;
  spanClass: string;
  aspectClass: string;
  onSelect: (project: CaseStudy) => void;
}

function ProjectCard({
  project,
  theme,
  spanClass,
  aspectClass,
  onSelect,
}: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`${spanClass} group flex flex-col`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`مشاهده کیس‌استادی ${project.title}`}
        className="w-full text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-canvas)] rounded-2xl"
      >
        {/* Live Procedural Motion Canvas Frame */}
        <div
          className={`relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-200 group-hover:border-[var(--border-strong)] ${aspectClass}`}
        >
          <ProjectCanvas
            sceneId={project.sceneId}
            theme={theme}
            accelerated={hovered}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          {/* Top-left subtle technical frame rate stamp */}
          <div className="pointer-events-none absolute top-4 left-4">
            <span className="font-tech text-[11px] font-medium tracking-wider px-2 py-1 rounded bg-[#09090B]/60 text-[#F5F3EE]/90 backdrop-blur-sm">
              {project.fps} · {project.duration}
            </span>
          </div>

          {/* Sharp Measured-Scrim Hover Overlay */}
          <div
            className={`absolute inset-0 flex flex-col justify-end p-5 sm:p-6 bg-gradient-to-t from-[#09090B]/92 via-[#09090B]/55 to-transparent transition-opacity duration-200 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex items-end justify-between gap-4 translate-y-1 transition-transform duration-200 group-hover:translate-y-0">
              <div className="min-w-0">
                <p className="text-xs text-[#F5F3EE]/75 truncate">{project.role}</p>
                <div className="mt-1 flex items-center gap-2 text-xs text-[#F5F3EE]/60">
                  <span className="tabular-fa">{project.yearFa}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-tech text-[11px]">{project.yearEn}</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-bold text-[var(--accent-fg)] whitespace-nowrap shrink-0">
                <span>مشاهده کیس‌استادی</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Editorial Metadata & Title Below Frame */}
        <div className="mt-4 flex items-baseline justify-between gap-4 px-0.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-fa">{project.yearFa}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.client}</span>
            </div>
            <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[var(--fg-primary)] transition-colors duration-200 group-hover:text-[var(--accent)]">
              {project.title}
            </h3>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg-primary)] whitespace-nowrap shrink-0">
            <span>جزئیات</span>
            <ArrowUpLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function SelectedWorks({ theme, onSelectProject }: SelectedWorksProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('همه');

  const filteredProjects =
    activeCategory === 'همه'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.category === activeCategory);

  const isAllView = activeCategory === 'همه';

  return (
    <section
      id="works"
      className="scroll-mt-24 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      {/* Section Header + Interactive Category Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
        <div>
          <p className="text-xs font-medium text-[var(--fg-muted)] mb-2">
            ۰۱. منتخب پروژه‌ها · ۱۴۰۳ تا ۱۴۰۴
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--fg-primary)]">
            آثار برگزیده
          </h2>
        </div>

        {/* Interactive Segmented Category Filter Bar */}
        <div
          role="tablist"
          aria-label="فیلتر دسته‌بندی آثار"
          className="flex items-center gap-1 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)] shadow-sm'
                    : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
        {filteredProjects.map((project, idx) => {
          let spanClass = 'md:col-span-6';
          let aspectClass = 'aspect-[16/10]';

          if (isAllView) {
            // Editorial asymmetric rhythm: Row 1 (7 + 5), Row 2 (5 + 7)
            if (idx === 0 || idx === 3) {
              spanClass = 'md:col-span-7';
              aspectClass = 'aspect-[16/10]';
            } else {
              spanClass = 'md:col-span-5';
              aspectClass = 'aspect-[16/12] md:aspect-[5/4]';
            }
          } else if (filteredProjects.length === 1) {
            spanClass = 'md:col-span-10 md:col-start-2';
            aspectClass = 'aspect-[16/9]';
          }

          return (
            <ProjectCard
              key={project.id}
              project={project}
              theme={theme}
              spanClass={spanClass}
              aspectClass={aspectClass}
              onSelect={onSelectProject}
            />
          );
        })}
      </div>
    </section>
  );
}
