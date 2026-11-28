import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectProject('next');
      } else if (event.key === 'ArrowLeft') {
        onSelectProject('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a14]/75 p-3 backdrop-blur-xl sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
            className="liquid-glass flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] text-[#eef3fb]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#aab7ca]">
                <span className="font-mono-tech text-[#67e8f9]">Project {project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.disciplineLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tech">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="liquid-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full px-4 text-xs font-medium text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9] hover:text-[#67e8f9]"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              <ProjectVisual
                project={project}
                disableParallax
                className="mb-6 h-56 w-full rounded-xl border border-slate-400/15 sm:h-72"
              />

              <p className="text-xs font-medium text-[#94a3b8]">{project.context}</p>
              <h2
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#eef3fb] sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
                {project.summary}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-slate-400/15 py-5 sm:grid-cols-4">
                {project.specs.map((spec) => (
                  <div key={spec.label}>
                    <p className="text-xs text-[#94a3b8]">{spec.label}</p>
                    <p className="font-mono-tech mt-1 text-xs font-medium text-[#eef3fb] sm:text-sm">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <h3 className="font-display text-base font-bold text-[#eef3fb]">
                  Engineering Architecture &amp; Execution
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.architecture.map((point, index) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#aab7ca]"
                    >
                      <span className="font-mono-tech mt-0.5 text-xs text-[#67e8f9]">
                        0{index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-slate-400/15 pt-5">
                <p className="text-xs text-[#94a3b8]">Hardware, Software &amp; Tools</p>
                <p className="mt-1.5 text-sm font-medium text-[#eef3fb]">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-400/15 bg-[#0b1324] px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => onSelectProject('prev')}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#aab7ca] transition-colors duration-150 hover:text-[#67e8f9]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Project</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject('next')}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#aab7ca] transition-colors duration-150 hover:text-[#67e8f9]"
              >
                <span>Next Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
