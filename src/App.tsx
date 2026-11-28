import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Contrast,
  Copy,
  FileText,
  Hand,
  Menu,
  MessageCircle,
} from 'lucide-react';
import { ContactInquiryForm } from './components/ContactInquiryForm';
import { HeroGlassScene } from './components/HeroGlassScene';
import { IntroCurtain } from './components/IntroCurtain';
import { KineticNavDrawer } from './components/KineticNavDrawer';
import { MagneticCursor } from './components/MagneticCursor';
import {
  AnimatedMetricValue,
  InteractivePortrait,
  LaserSectionDivider,
  MagneticButton,
  ParallaxSectionHeader,
  ScrollSplitStatement,
  SpotlightCard,
  TimelineRevealRow,
} from './components/MotionPrimitives';
import { ProjectModal } from './components/ProjectModal';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { ScrollProjectShowcase } from './components/ScrollProjectShowcase';
import { SocialIcon } from './components/SocialIcons';
import { VelocityMarquee } from './components/VelocityMarquee';
import {
  BUSINESS_SECTORS,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  EXPERTISE_PILLARS,
  KEY_METRICS,
  PORTFOLIO_ASSETS,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SOCIAL_PROFILES,
} from './data/portfolioData';

const PRIMARY_NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'ventures', label: 'Ventures' },
] as const;

const SCROLL_SPY_SECTION_IDS = [
  'about',
  'expertise',
  'projects',
  'journey',
  'ventures',
  'contact',
] as const;

const MARQUEE_ROW_ONE = [
  'Industrial Automation',
  'Embedded Systems',
  'PCB Design',
  'PLC & SCADA',
];

const MARQUEE_ROW_TWO = [
  'IoT Architecture',
  'Nimata Holdings',
  'Control Engineering',
];

type ThemeMode = 'midnight' | 'technical';
const THEME_STORAGE_KEY = 'nirmal-portfolio-theme';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'technical' ? 'technical' : 'midnight';
    } catch {
      return 'midnight';
    }
  });

  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'midnight' ? 'technical' : 'midnight'));
  };

  useEffect(() => {
    const sections = SCROLL_SPY_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        });

        if (window.scrollY < 240) {
          setActiveSection(null);
          return;
        }

        if (visibleRatios.size > 0) {
          let bestId: string | null = null;
          let bestRatio = -1;
          for (const id of SCROLL_SPY_SECTION_IDS) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -56% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    sections.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 240) {
        setActiveSection(null);
      }
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const selectedProject: ProjectItem | null = useMemo(() => {
    if (!selectedProjectId) return null;
    return PROJECTS.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId]);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCycleProject = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const pool = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
    const currentIndex = pool.findIndex((p) => p.id === selectedProjectId);
    if (currentIndex === -1) {
      setSelectedProjectId(pool[0]?.id ?? null);
      return;
    }
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % pool.length
        : (currentIndex - 1 + pool.length) % pool.length;
    setSelectedProjectId(pool[nextIndex].id);
  };

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#080d19] text-[#eef3fb]">
      <IntroCurtain />
      <ReadingProgressBar />
      <MagneticCursor />

      {/* Sticky 3-Zone Top Bar (solid midnight surface, no backdrop-filter over WebGL) */}
      <header className="sticky top-0 z-40 border-b border-slate-400/15 bg-[#080d19]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-[#eef3fb] whitespace-nowrap shrink-0 sm:text-lg"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#aab7ca] md:flex"
          >
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#67e8f9]' : 'text-[#aab7ca] hover:text-[#67e8f9]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#67e8f9] to-[#38bdf8]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'technical'}
              aria-label={
                theme === 'technical'
                  ? 'Switch to Deep Midnight theme'
                  : 'Switch to High-Contrast Technical grayscale theme'
              }
              title={
                theme === 'technical'
                  ? 'Active: High-Contrast Technical — switch to Deep Midnight'
                  : 'Active: Deep Midnight — switch to High-Contrast Technical'
              }
              className="liquid-glass-canvas-safe inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9] whitespace-nowrap shrink-0"
            >
              <Contrast className="h-4 w-4 text-[#67e8f9]" aria-hidden="true" />
              <span className="hidden sm:inline">
                {theme === 'technical' ? 'Deep Midnight' : 'Technical HC'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open full-screen navigation menu"
              aria-expanded={isMenuOpen}
              className="liquid-glass-canvas-safe inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9] whitespace-nowrap shrink-0"
            >
              <span>Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Stage with Center-Staged Interactive Three.js Sculpture & Multi-Stage Entrance */}
        <section
          className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-slate-400/15 bg-gradient-to-b from-[#080d19] via-[#0c162b] to-[#080d19] pb-10 pt-4 sm:pt-6 lg:pb-14 lg:pt-10"
        >
          {/* Single WebGL Stage: Dedicated Unobstructed Viewport on Mobile (<1024px), Full-Hero Backdrop on Desktop (>=1024px) */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.0, delay: prefersReduced ? 0 : 2.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 h-[430px] w-full shrink-0 sm:h-[490px] lg:absolute lg:inset-0 lg:h-full"
          >
            <HeroGlassScene imageUrl={PORTFOLIO_ASSETS.heroPortraitCutout} />

            {/* Mobile-only Floating Greeting & Orbit Hint inside the dedicated 3D viewport */}
            <div className="pointer-events-none absolute inset-x-0 top-3 z-20 mx-auto flex max-w-7xl justify-end px-5 sm:px-8 lg:hidden">
              <motion.button
                type="button"
                onClick={() => handleNavigate('about')}
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.45, y: 20 }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, y: [0, -4, 0] }
                }
                transition={
                  prefersReduced
                    ? { duration: 0.2 }
                    : {
                        opacity: { duration: 0.45, delay: 2.8 },
                        scale: { type: 'spring', stiffness: 280, damping: 18, delay: 2.8 },
                        y: {
                          duration: 3.6,
                          delay: 3.25,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }
                }
                className="pointer-events-auto inline-flex items-center gap-2.5 rounded-2xl border border-[#67e8f9]/40 bg-[#080d19]/85 px-3.5 py-2 text-left shadow-[0_14px_36px_rgba(2,6,23,0.72)] backdrop-blur-md transition-colors duration-150 hover:border-[#67e8f9]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#67e8f9]/15 text-[#67e8f9]">
                  <Hand className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-xs font-bold text-[#eef3fb] sm:text-sm">
                    Hi! I&apos;m Nirmal
                  </span>
                  <span className="block text-[11px] text-[#aab7ca]">
                    Tap to explore profile
                  </span>
                </span>
              </motion.button>
            </div>

            <p className="pointer-events-none absolute inset-x-0 bottom-3 z-20 text-center font-mono-tech text-[10px] tracking-widest text-[#94a3b8] lg:hidden">
              DRAG TO ORBIT 3D STAGE
            </p>
          </motion.div>

          {/* Subtle Architectural Grid Framing Outer Edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden opacity-15 lg:block"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse at 56% 50%, transparent 24%, black 60%, transparent 88%)',
              WebkitMaskImage:
                'radial-gradient(ellipse at 56% 50%, transparent 24%, black 60%, transparent 88%)',
            }}
          />

          {/* Responsive Bottom Edge Scrim above Key Metrics Strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#080d19] to-transparent"
          />

          <div className="pointer-events-none relative z-20 mx-auto mt-4 flex w-full max-w-7xl flex-1 flex-col justify-center px-5 sm:px-8 lg:mt-0">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-7">
              {/* Left Surrounding Scrim Panel: Eyebrow, Clip-Path Headline, Lead & Magnetic CTAs */}
              <motion.div
                className="pointer-events-auto rounded-[28px] border border-white/15 bg-[#080d19]/78 p-6 shadow-[0_24px_64px_rgba(2,6,23,0.72)] backdrop-blur-md sm:p-8 lg:col-span-5"
              >
                {/* Stage 3: Hairline & Horizontal Clip Kicker */}
                <div className="flex items-center gap-3">
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: prefersReduced ? 0 : 2.6, ease: [0.16, 1, 0.3, 1] }}
                    className="h-px w-8 origin-left bg-[#67e8f9]/70"
                  />
                  <motion.p
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.3 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                    transition={{ duration: 0.8, delay: prefersReduced ? 0 : 2.64, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono-tech text-xs tracking-wide text-[#67e8f9]"
                  >
                    {PROFILE.availability}
                  </motion.p>
                </div>

                {/* Stage 4: Smooth Clip-Path Multi-Line Headline Reveal */}
                <h1 className="mt-4 text-balance font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-[#eef3fb] sm:text-5xl xl:text-[3.6rem]">
                  <motion.span
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { clipPath: 'inset(0% 0% 100% 0%)', y: 32, opacity: 0.15 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 }}
                    transition={{ duration: 0.9, delay: prefersReduced ? 0 : 2.76, ease: [0.16, 1, 0.3, 1] }}
                    className="block pb-1"
                  >
                    Engineering ideas
                  </motion.span>
                  <motion.span
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { clipPath: 'inset(0% 0% 100% 0%)', y: 36, opacity: 0.15 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 }}
                    transition={{ duration: 0.95, delay: prefersReduced ? 0 : 2.92, ease: [0.16, 1, 0.3, 1] }}
                    className="block bg-gradient-to-r from-[#67e8f9] via-[#38bdf8] to-[#93c5fd] bg-clip-text pb-1.5 text-transparent"
                  >
                    into real solutions.
                  </motion.span>
                </h1>

                <motion.p
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, y: 16 }
                  }
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: prefersReduced ? 0 : 3.08, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 text-sm leading-relaxed text-[#cbd5e1] sm:text-base"
                >
                  {PROFILE.lead}
                </motion.p>

                <motion.div
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: prefersReduced ? 0 : 3.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 flex flex-wrap items-center gap-3.5"
                >
                  <MagneticButton>
                    <button
                      type="button"
                      data-cursor="OPEN"
                      onClick={() => handleNavigate('projects')}
                      className="liquid-glass-cta inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[#07111e] transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap shrink-0"
                    >
                      <span>Explore Work</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </MagneticButton>

                  <MagneticButton>
                    <a
                      href={PORTFOLIO_ASSETS.cvPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass-canvas-safe inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9] whitespace-nowrap shrink-0"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>View CV PDF</span>
                    </a>
                  </MagneticButton>
                </motion.div>
              </motion.div>

              {/* Desktop Open Center Stage Window: Frameless Animated Figure + Spring "Hi!" Greeting Popup */}
              <div className="relative hidden flex-col items-center justify-between py-2 lg:col-span-4 lg:flex lg:min-h-[530px]">
                <div className="flex w-full justify-end pr-1 pt-1 sm:pr-3">
                  <motion.button
                    type="button"
                    onClick={() => handleNavigate('about')}
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.45, y: 24 }
                    }
                    animate={
                      prefersReduced
                        ? { opacity: 1 }
                        : {
                            opacity: 1,
                            scale: 1,
                            y: [0, -5, 0],
                          }
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0.2 }
                        : {
                            opacity: { duration: 0.45, delay: 2.96 },
                            scale: {
                              type: 'spring',
                              stiffness: 280,
                              damping: 18,
                              delay: 2.96,
                            },
                            y: {
                              duration: 3.6,
                              delay: 3.4,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }
                    }
                    className="pointer-events-auto inline-flex items-center gap-3 rounded-2xl border border-[#67e8f9]/40 bg-[#080d19]/82 px-4 py-2.5 text-left shadow-[0_16px_40px_rgba(2,6,23,0.68)] backdrop-blur-md transition-colors duration-150 hover:border-[#67e8f9]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#67e8f9]/15 text-[#67e8f9]">
                      <Hand className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-sm font-bold text-[#eef3fb]">
                        Hi! I&apos;m Nirmal
                      </span>
                      <span className="block text-[11px] text-[#aab7ca]">
                        Tap to explore my profile
                      </span>
                    </span>
                  </motion.button>
                </div>

                <motion.p
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: prefersReduced ? 0 : 3.25, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none font-mono-tech text-[10px] tracking-widest text-[#94a3b8]"
                >
                  DRAG TO ORBIT 3D STAGE
                </motion.p>
              </div>

              {/* Right Surrounding Scrim Panel: Quick Technical Highlights */}
              <motion.div
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20, filter: 'blur(6px)' }
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.85, delay: prefersReduced ? 0 : 3.12, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto rounded-[24px] border border-white/15 bg-[#080d19]/78 p-5 shadow-[0_24px_64px_rgba(2,6,23,0.72)] backdrop-blur-md sm:p-6 lg:col-span-3"
              >
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#67e8f9]">
                  Featured Builds
                </p>
                <p className="mt-1 text-xs text-[#94a3b8]">
                  Inspect hardware &amp; PLC architecture
                </p>

                <div className="mt-4 divide-y divide-white/10">
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setSelectedProjectId('smart-medicine-dispenser')}
                    className="group flex w-full items-center justify-between py-3 text-left transition-colors hover:text-[#67e8f9]"
                  >
                    <span>
                      <span className="block font-display text-sm font-bold text-[#eef3fb] group-hover:text-[#67e8f9]">
                        IoT Medicine Dispenser
                      </span>
                      <span className="block text-[11px] text-[#94a3b8]">
                        ESP32 · React Native · Embedded
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#67e8f9]" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setSelectedProjectId('fsk-modem-pcb')}
                    className="group flex w-full items-center justify-between py-3 text-left transition-colors hover:text-[#67e8f9]"
                  >
                    <span>
                      <span className="block font-display text-sm font-bold text-[#eef3fb] group-hover:text-[#67e8f9]">
                        FSK Modem PCB
                      </span>
                      <span className="block text-[11px] text-[#94a3b8]">
                        Multi-stage analog · Routing
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#67e8f9]" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setSelectedProjectId('conveyor-elevator-plc')}
                    className="group flex w-full items-center justify-between py-3 text-left transition-colors hover:text-[#67e8f9]"
                  >
                    <span>
                      <span className="block font-display text-sm font-bold text-[#eef3fb] group-hover:text-[#67e8f9]">
                        PLC Conveyor Control
                      </span>
                      <span className="block text-[11px] text-[#94a3b8]">
                        Ladder logic · Interlocks
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#67e8f9]" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Full-width Key Metrics Strip below Hero Stage */}
          <div className="relative z-20 mx-auto mt-10 w-full max-w-7xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-canvas-safe grid grid-cols-1 overflow-hidden rounded-[24px] sm:grid-cols-2 lg:grid-cols-4"
            >
              {KEY_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col justify-between p-5 sm:p-6 ${
                    idx === 1
                      ? 'border-t border-slate-400/15 sm:border-l sm:border-t-0'
                      : idx === 2
                        ? 'border-t border-slate-400/15 lg:border-l lg:border-t-0'
                        : idx === 3
                          ? 'border-t border-slate-400/15 sm:border-l lg:border-t-0'
                          : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-[#94a3b8]">{metric.label}</p>
                      <AnimatedMetricValue
                        value={metric.countTo}
                        decimals={metric.decimals}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                        delayMs={180 + idx * 110}
                        className="font-mono-tech shrink-0 text-xl font-bold tracking-tight text-[#67e8f9] sm:text-2xl"
                      />
                    </div>
                    <p className="mt-2.5 font-display text-base font-bold text-[#eef3fb]">
                      {metric.value}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#aab7ca]">{metric.detail}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Calm, Readable Kinetic Marquee */}
        <div
          aria-label="Engineering disciplines and ventures"
          className="bg-[#0b1324] py-4"
        >
          <VelocityMarquee items={[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_TWO]} baseVelocity={-1.1} />
        </div>

        <LaserSectionDivider />

        {/* 01. About Section (Full-Width Header + Tightly Aligned Studio Portrait & Narrative Split) */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
          <ParallaxSectionHeader
            indexLabel="01. About"
            title="Curiosity drives me. Engineering gives it direction."
            subtitle="Bridging university instrumentation research with commercial operations in Sri Lanka."
          />

          <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="aspect-[3/4] w-full max-w-[380px] sm:max-w-[400px] lg:col-span-5 lg:max-w-[410px]">
              <InteractivePortrait
                src={PORTFOLIO_ASSETS.portrait}
                alt="Nirmal Priyanjana Rathnayaka portrait"
                title={PROFILE.fullName}
                subtitle="BET (Hons) Undergraduate · Director, Nimata Holdings"
              />
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#aab7ca] lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-xl font-medium leading-relaxed text-[#eef3fb] sm:text-2xl"
              >
                I am a third-year undergraduate at the University of Colombo pursuing a Bachelor of
                Engineering Technology (Honours) in Instrumentation and Automation Technology
                (2024–2028).
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                My focus sits at the intersection of industrial automation, PLC programming,
                embedded microcontrollers, PCB design, and electronic circuit development. I enjoy
                taking hardware concepts from schematic routing and sensor integration all the way
                to reliable software interfaces.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                Alongside my academic work and PLC certification at the Sri Lanka Institute of
                Robotics, I serve as Director of Nimata Holdings (Pvt) Ltd., guiding daily
                operations and strategic growth across multiple commercial sectors. I am actively
                seeking an industrial training or engineering internship where I can contribute to
                real engineering teams.
              </motion.p>

              <SpotlightCard className="liquid-glass mt-2 grid grid-cols-1 gap-5 rounded-[24px] p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <p className="text-xs text-[#94a3b8]">Core Soft Strengths</p>
                  <p className="mt-1.5 text-sm font-medium text-[#eef3fb]">
                    Leadership · Adaptability · Quick Learning · Time Management · Teamwork
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8]">Working Languages</p>
                  <p className="mt-1.5 text-sm font-medium text-[#eef3fb]">
                    Sinhala (Native) · English (Diploma in Advanced English)
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        <LaserSectionDivider />

        {/* 02. Expertise Section */}
        <section
          id="expertise"
          className="bg-[#0b1324] py-14 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ParallaxSectionHeader
              indexLabel="02. Expertise"
              title="Tools I use to make systems work."
              subtitle="A practical, continuously expanding toolkit spanning control panels, routed circuits, CAD modeling, and cross-platform software."
            />

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {EXPERTISE_PILLARS.map((pillar, idx) => (
                <SpotlightCard
                  key={pillar.index}
                  delay={idx * 0.08}
                  className="liquid-glass flex h-full flex-col justify-between rounded-[24px] p-6 transition-colors duration-200 hover:border-[#67e8f9]/50 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-400/15 pb-3.5">
                      <h3 className="font-display text-xl font-bold text-[#eef3fb]">
                        {pillar.title}
                      </h3>
                      <span className="font-mono-tech text-xs text-[#67e8f9]">{pillar.index}</span>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#aab7ca]">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-slate-400/15 pt-3.5 text-xs font-medium leading-relaxed text-[#cbd5e1]">
                    {pillar.tools.join(' · ')}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <LaserSectionDivider />

        {/* 03. Selected Work (Vertical Bento Grid with Staggered Blur-Clear & 3D Tilt Reveals) */}
        <ScrollProjectShowcase
          projects={filteredProjects}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onSelectProject={setSelectedProjectId}
        />

        <LaserSectionDivider />

        {/* Calm Engineering Philosophy Statement */}
        <ScrollSplitStatement
          topLine="Precision in hardware. Clarity in software. Purpose in leadership."
          bottomLine="Connecting University of Colombo automation research with real-world systems across Sri Lanka."
        />

        <LaserSectionDivider />

        {/* 04. Journey (Education & Experience with Staggered Timeline Reveals) */}
        <section id="journey" className="bg-[#080d19] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ParallaxSectionHeader
              indexLabel="04. Journey"
              title="Education, leadership & experience."
            />

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
              <div className="liquid-glass flex h-full flex-col rounded-[24px] p-6 sm:p-7">
                <h3 className="border-b border-slate-400/15 pb-3 font-display text-lg font-bold text-[#eef3fb]">
                  Education &amp; Technical Training
                </h3>
                <div className="flex-1 divide-y divide-slate-400/15">
                  {EDUCATION_TIMELINE.map((entry, idx) => (
                    <TimelineRevealRow key={entry.title} index={idx} className="py-4 last:pb-1">
                      <p className="font-mono-tech text-xs text-[#67e8f9]">{entry.period}</p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#eef3fb]">
                        {entry.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-[#cbd5e1]">
                        {entry.organization}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#aab7ca]">{entry.detail}</p>
                    </TimelineRevealRow>
                  ))}
                </div>
              </div>

              <div className="liquid-glass flex h-full flex-col rounded-[24px] p-6 sm:p-7">
                <h3 className="border-b border-slate-400/15 pb-3 font-display text-lg font-bold text-[#eef3fb]">
                  Work Experience &amp; Extra-Curriculars
                </h3>
                <div className="flex-1 divide-y divide-slate-400/15">
                  {EXPERIENCE_TIMELINE.map((entry, idx) => (
                    <TimelineRevealRow key={entry.title} index={idx} className="py-4 last:pb-1">
                      <p className="font-mono-tech text-xs text-[#67e8f9]">{entry.period}</p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#eef3fb]">
                        {entry.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-[#cbd5e1]">
                        {entry.organization}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#aab7ca]">{entry.detail}</p>
                    </TimelineRevealRow>
                  ))}
                </div>
              </div>
            </div>

            {/* Certifications & Academic Credentials Strip */}
            <div className="mt-10 border-t border-slate-400/15 pt-10">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono-tech text-xs text-[#67e8f9]">
                    Credentials &amp; Distinctions
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#eef3fb]">
                    Verified qualifications &amp; recognitions.
                  </h3>
                </div>
                <p className="text-xs text-[#94a3b8]">
                  Industrial automation · Academic honors · Student leadership
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <SpotlightCard
                    key={cert.code}
                    delay={idx * 0.06}
                    className="liquid-glass flex h-full flex-col justify-between rounded-[22px] p-5 transition-colors duration-200 hover:border-[#67e8f9]/50"
                  >
                    <div>
                      <p className="font-mono-tech text-[11px] text-[#67e8f9]">
                        {cert.code} · {cert.year}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#94a3b8]">{cert.category}</p>
                      <h4 className="mt-2.5 font-display text-base font-bold leading-snug text-[#eef3fb]">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[#cbd5e1]">{cert.issuer}</p>
                    </div>
                    <p className="mt-3.5 border-t border-slate-400/15 pt-3 text-xs leading-relaxed text-[#aab7ca]">
                      {cert.summary}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        <LaserSectionDivider />

        {/* 05. Ventures (Nimata Holdings) */}
        <section
          id="ventures"
          className="bg-[#0b1324] py-14 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:sticky lg:top-24 lg:col-span-5">
                <ParallaxSectionHeader
                  indexLabel="05. Ventures"
                  title="Director at Nimata Holdings."
                />
                <p className="mt-3 text-base leading-relaxed text-[#aab7ca]">
                  Beyond university engineering labs, I serve as Director of Nimata Holdings (Pvt)
                  Ltd., overseeing daily operations, strategic planning, and customer experience
                  across hospitality, hardware retail, construction, and printing services.
                </p>
                <a
                  href={PROFILE.cafeMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9]"
                >
                  <span>Locate The Cafe, Nuwara Eliya</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {BUSINESS_SECTORS.map((sector, idx) => (
                  <SpotlightCard
                    key={sector.index}
                    delay={idx * 0.08}
                    className={`liquid-glass flex h-full flex-col justify-between rounded-[24px] p-6 transition-colors duration-200 hover:border-[#67e8f9]/50 ${
                      sector.featured ? 'border-[#67e8f9]/40' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-xs text-[#67e8f9]">
                          {sector.index}
                        </span>
                        <span className="text-xs text-[#94a3b8]">{sector.focus}</span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-[#eef3fb]">
                        {sector.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#aab7ca]">
                      {sector.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        <LaserSectionDivider variant="glow-line" />

        {/* 06. Contact */}
        <section id="contact" className="bg-[#080d19] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ParallaxSectionHeader
              indexLabel="06. Contact"
              title="Let's build something worthwhile."
              subtitle="Available for industrial training, automation engineering internships, and collaborative hardware-software projects."
            />

              <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                <SpotlightCard className="liquid-glass flex h-full flex-col justify-between gap-4 rounded-[24px] p-6">
                  <div>
                    <p className="text-xs text-[#94a3b8]">Direct Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-2 block break-all font-display text-lg font-bold text-[#eef3fb] hover:text-[#67e8f9] sm:text-xl"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="liquid-glass-cta inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-[#07111e] whitespace-nowrap shrink-0"
                    >
                      <span>Send Email</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      className="liquid-glass inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#eef3fb] hover:border-[#67e8f9] whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#67e8f9]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </SpotlightCard>

                <SpotlightCard
                  delay={0.08}
                  className="liquid-glass flex h-full flex-col justify-between gap-4 rounded-[24px] p-6"
                >
                  <div>
                    <p className="text-xs text-[#94a3b8]">Phone / WhatsApp</p>
                    <a
                      href={PROFILE.phoneHref}
                      className="font-mono-tech mt-2 block text-lg font-bold text-[#eef3fb] hover:text-[#67e8f9] sm:text-xl"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass-cta inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-[#07111e] transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={PROFILE.phoneHref}
                      className="liquid-glass inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#eef3fb] hover:border-[#67e8f9] whitespace-nowrap shrink-0"
                    >
                      <span>Call Now</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROFILE.phone)}
                      className="liquid-glass inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#eef3fb] hover:border-[#67e8f9] whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#67e8f9]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              </div>

              <div className="mt-5">
                <ContactInquiryForm />
              </div>

              <div className="mt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono-tech text-xs text-[#67e8f9]">
                    Social &amp; Engineering Channels
                  </p>
                  <a
                    href={PORTFOLIO_ASSETS.cvPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-[#eef3fb] transition-colors duration-150 hover:border-[#67e8f9]/60 hover:text-[#67e8f9] whitespace-nowrap shrink-0"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#67e8f9]" aria-hidden="true" />
                    <span>Download CV PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {SOCIAL_PROFILES.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass group flex min-h-[72px] items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#67e8f9]/60"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#67e8f9]/25 bg-[#67e8f9]/10 text-[#67e8f9] transition-colors duration-200 group-hover:border-[#67e8f9]/55 group-hover:bg-[#67e8f9]/20">
                          <SocialIcon platform={social.id} className="h-[18px] w-[18px]" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-[#eef3fb] transition-colors duration-150 group-hover:text-[#67e8f9]">
                            {social.name}
                          </p>
                          <p className="font-mono-tech truncate text-xs text-[#94a3b8]">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#94a3b8] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#67e8f9]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-400/15 bg-[#080d19] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 text-xs text-[#94a3b8] md:flex-row md:items-center sm:px-8">
          <div className="space-y-1">
            <p className="font-display font-bold text-[#eef3fb]">{PROFILE.name}</p>
            <p>
              © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
            </p>
          </div>

          <div
            aria-label="Social media links"
            className="flex flex-wrap items-center gap-2"
          >
            {SOCIAL_PROFILES.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} (${social.handle})`}
                title={`${social.name} · ${social.handle}`}
                className="liquid-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-[#cbd5e1] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#67e8f9]/60 hover:text-[#67e8f9]"
              >
                <SocialIcon platform={social.id} className="h-4 w-4" />
              </a>
            ))}
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-[#eef3fb] hover:text-[#67e8f9]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <KineticNavDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
        activeSectionId={activeSection}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={handleCycleProject}
      />
    </div>
  );
}
