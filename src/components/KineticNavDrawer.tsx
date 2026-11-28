import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { NAV_SECTIONS, PORTFOLIO_ASSETS, PROFILE, SOCIAL_PROFILES } from '../data/portfolioData';
import { SocialIcon } from './SocialIcons';

interface KineticNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  activeSectionId?: string | null;
}

export function KineticNavDrawer({
  isOpen,
  onClose,
  onNavigate,
  activeSectionId = null,
}: KineticNavDrawerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const matchedIdx = activeSectionId
      ? NAV_SECTIONS.findIndex((section) => section.id === activeSectionId)
      : -1;
    setActiveIndex(matchedIdx >= 0 ? matchedIdx : 0);
  }, [isOpen, activeSectionId]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const activePreview = NAV_SECTIONS[activeIndex] ?? NAV_SECTIONS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#060b16]/88 text-[#eef3fb] backdrop-blur-2xl"
        >
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between border-b border-white/10 px-5 sm:px-8">
            <span className="font-display text-base font-bold tracking-tight text-[#eef3fb] whitespace-nowrap">
              {PROFILE.name}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="liquid-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9] hover:text-[#67e8f9] whitespace-nowrap"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-10 overflow-y-auto px-5 py-8 sm:px-8 lg:grid-cols-12 lg:items-center lg:py-12">
            <nav className="flex flex-col gap-1 lg:col-span-7" aria-label="Full screen navigation">
              {NAV_SECTIONS.map((section, idx) => {
                const isFocused = idx === activeIndex;
                const isCurrentSection = activeSectionId === section.id;
                return (
                  <motion.button
                    key={section.id}
                    type="button"
                    aria-current={isCurrentSection ? 'location' : undefined}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.1 + idx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => {
                      onNavigate(section.id);
                      onClose();
                    }}
                    className="group flex min-h-[54px] items-baseline justify-between border-b border-slate-400/15 py-3 text-left transition-colors duration-150"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono-tech text-xs transition-colors duration-150 ${
                          isFocused || isCurrentSection ? 'text-[#67e8f9]' : 'text-[#94a3b8]'
                        }`}
                      >
                        {section.index}
                      </span>
                      <span
                        className={`font-display text-3xl font-bold tracking-tight transition-transform duration-200 sm:text-5xl lg:text-6xl ${
                          isFocused
                            ? 'translate-x-3 text-[#67e8f9]'
                            : isCurrentSection
                              ? 'text-[#67e8f9]/90 group-hover:translate-x-3 group-hover:text-[#67e8f9]'
                              : 'text-[#eef3fb] group-hover:translate-x-3 group-hover:text-[#67e8f9]'
                        }`}
                      >
                        {section.label}
                      </span>
                      {isCurrentSection && (
                        <span className="font-mono-tech hidden text-[11px] text-[#67e8f9] sm:inline">
                          · Current
                        </span>
                      )}
                    </span>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-all duration-200 sm:h-6 sm:w-6 ${
                        isFocused
                          ? 'translate-x-0 rotate-45 text-[#67e8f9] opacity-100'
                          : '-translate-x-2 text-[#94a3b8] opacity-40 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </motion.button>
                );
              })}
            </nav>

            <div className="liquid-glass flex flex-col justify-between gap-8 rounded-[26px] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="font-mono-tech text-xs text-[#67e8f9]">
                    Section {activePreview.index}
                  </span>
                  <span className="text-xs text-[#aab7ca]">{activePreview.highlight}</span>
                </div>

                <motion.div
                  key={activePreview.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6"
                >
                  <h2 className="font-display text-2xl font-bold leading-tight text-[#eef3fb]">
                    {activePreview.headline}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#aab7ca]">
                    {activePreview.summary}
                  </p>
                </motion.div>

                <button
                  type="button"
                  onClick={() => {
                    onNavigate(activePreview.id);
                    onClose();
                  }}
                  className="liquid-glass-cta mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[#07111e] transition-transform duration-150 hover:scale-[1.03]"
                >
                  <span>Jump to {activePreview.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="border-t border-slate-400/15 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#aab7ca]">
                  <span>{PROFILE.location}</span>
                  <a
                    href={PORTFOLIO_ASSETS.cvPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[#eef3fb] hover:text-[#67e8f9]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#67e8f9]" aria-hidden="true" />
                    <span>CV PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div
                  aria-label="Social media profiles"
                  className="mt-3.5 flex flex-wrap items-center gap-2"
                >
                  {SOCIAL_PROFILES.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.name} (${social.handle})`}
                      title={`${social.name} · ${social.handle}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/20 bg-white/[0.03] text-[#cbd5e1] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9]"
                    >
                      <SocialIcon platform={social.id} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
