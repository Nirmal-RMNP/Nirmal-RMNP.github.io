import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { BentoRevealCard, ParallaxSectionHeader } from './MotionPrimitives';
import { PlcConveyorSimulator } from './PlcConveyorSimulator';

interface ScrollProjectShowcaseProps {
  projects: ProjectItem[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onSelectProject: (projectId: string) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'iot', label: 'Embedded & IoT' },
  { id: 'automation', label: 'PLC & SCADA' },
  { id: 'pcb', label: 'PCB Design' },
];

const CARD_LAYOUT_SPRING = {
  type: 'spring' as const,
  stiffness: 290,
  damping: 30,
  mass: 0.85,
};

const TAB_PILL_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 34,
  mass: 0.8,
};

export function ScrollProjectShowcase({
  projects,
  activeCategory,
  onSelectCategory,
  onSelectProject,
}: ScrollProjectShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [hasFiltered, setHasFiltered] = useState(false);

  const handleSelectCategory = (category: ProjectCategory) => {
    if (category === activeCategory) return;
    setHasFiltered(true);
    onSelectCategory(category);
  };

  return (
    <section id="projects" className="relative bg-[#080d19] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <LayoutGroup id="selected-work-showcase">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <ParallaxSectionHeader
              indexLabel="03. Selected Work"
              title="Projects & technical builds."
            />

            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="liquid-glass flex flex-wrap items-center gap-1 rounded-full p-1.5"
            >
              {FILTER_OPTIONS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(tab.id)}
                    className={`relative min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive ? 'text-[#07111e]' : 'text-[#aab7ca] hover:text-[#eef3fb]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="selected-work-category-pill"
                        transition={prefersReduced ? { duration: 0.12 } : TAB_PILL_SPRING}
                        aria-hidden="true"
                        className="liquid-glass-cta absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout={prefersReduced ? false : 'position'}
            transition={CARD_LAYOUT_SPRING}
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {projects.map((project, idx) => {
                const isFeaturedWide = Boolean(project.featured && activeCategory === 'all');
                return (
                  <motion.article
                    key={project.id}
                    layout={!prefersReduced}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.95, y: 16 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.95, y: -10 }
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0.16 }
                        : {
                            layout: CARD_LAYOUT_SPRING,
                            opacity: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
                            scale: CARD_LAYOUT_SPRING,
                            y: CARD_LAYOUT_SPRING,
                          }
                    }
                    style={{ borderRadius: 24 }}
                    className={`group ${isFeaturedWide ? 'md:col-span-2' : ''}`}
                  >
                    <BentoRevealCard
                      index={idx}
                      enableScrollReveal={!hasFiltered}
                      cursorLabel="VIEW"
                      onClick={() => onSelectProject(project.id)}
                      className={`liquid-glass flex h-full cursor-pointer flex-col rounded-[24px] transition-colors duration-200 hover:border-[#67e8f9]/60 ${
                        isFeaturedWide ? 'lg:grid lg:grid-cols-12' : ''
                      }`}
                    >
                      <ProjectVisual
                        project={project}
                        className={
                          isFeaturedWide
                            ? 'h-64 w-full border-b border-slate-400/15 sm:h-80 lg:col-span-6 lg:h-full lg:min-h-[380px] lg:border-b-0 lg:border-r'
                            : 'h-56 w-full border-b border-slate-400/15'
                        }
                      />

                      <motion.div
                        layout={prefersReduced ? false : 'position'}
                        transition={CARD_LAYOUT_SPRING}
                        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                          isFeaturedWide ? 'lg:col-span-6 lg:p-9' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4 text-xs text-[#aab7ca]">
                            <span>
                              <span className="font-mono-tech text-[#67e8f9]">
                                Project {project.index}
                              </span>{' '}
                              <span aria-hidden="true">·</span> {project.disciplineLabel}
                            </span>
                            <span className="font-mono-tech">{project.year}</span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#eef3fb] transition-colors duration-150 group-hover:text-[#67e8f9] sm:text-2xl">
                            {project.title}
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#aab7ca]">
                            {project.subtitle}
                          </p>

                          {isFeaturedWide && (
                            <motion.div
                              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-400/15 pt-5"
                            >
                              {project.specs.slice(0, 4).map((spec) => (
                                <div key={spec.label}>
                                  <p className="text-[11px] text-[#94a3b8]">{spec.label}</p>
                                  <p className="font-mono-tech mt-0.5 text-xs font-medium text-[#eef3fb]">
                                    {spec.value}
                                  </p>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </div>

                        <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-400/15 pt-4">
                          <p className="truncate text-xs text-[#cbd5e1]">
                            {project.stack.slice(0, 4).join(' · ')}
                          </p>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#67e8f9] whitespace-nowrap shrink-0">
                            <span>Inspect Specs</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </motion.div>
                    </BentoRevealCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <motion.div
            layout={prefersReduced ? false : 'position'}
            transition={CARD_LAYOUT_SPRING}
          >
            <PlcConveyorSimulator />
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}
