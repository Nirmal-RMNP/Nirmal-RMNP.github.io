import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface ParallaxSectionHeaderProps {
  indexLabel: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function ParallaxSectionHeader({
  indexLabel,
  title,
  subtitle,
  className = '',
}: ParallaxSectionHeaderProps) {
  return (
    <div className={className}>
      <p className="font-mono-tech text-xs text-[#67e8f9]">{indexLabel}</p>
      <MaskedReveal>
        <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-[#eef3fb] sm:text-5xl">
          {title}
        </h2>
      </MaskedReveal>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#aab7ca] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedReveal({ children, delay = 0, className = '' }: MaskedRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  cursorLabel?: string;
  delay?: number;
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  cursorLabel,
  delay = 0,
}: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const prefersReduced = useReducedMotion();

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      data-cursor={cursorLabel}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 28, filter: 'blur(6px)' }
      }
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(440px circle at ${coords.x}px ${coords.y}px, rgba(103, 232, 249, 0.11), transparent 70%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

interface BentoRevealCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  cursorLabel?: string;
  index?: number;
  enableScrollReveal?: boolean;
}

export function BentoRevealCard({
  children,
  className = '',
  onClick,
  cursorLabel,
  index = 0,
  enableScrollReveal = true,
}: BentoRevealCardProps) {
  const prefersReduced = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 200, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 200, damping: 24 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });

    if (prefersReduced || !window.matchMedia('(pointer: fine)').matches) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 4.5);
    tiltX.set(-py * 4.5);
  };

  const handlePointerLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    tiltX.set(0);
    tiltY.set(0);
  };

  const shouldScrollReveal = enableScrollReveal && !prefersReduced;

  return (
    <motion.div
      data-cursor={cursorLabel}
      initial={
        shouldScrollReveal
          ? {
              opacity: 0,
              y: 38,
              scale: 0.94,
              rotateX: 6,
              filter: 'blur(8px)',
            }
          : false
      }
      whileInView={
        shouldScrollReveal
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              filter: 'blur(0px)',
            }
          : undefined
      }
      viewport={shouldScrollReveal ? { once: true, amount: 0.14 } : undefined}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={
        prefersReduced
          ? { borderRadius: 24 }
          : {
              borderRadius: 24,
              rotateX: smoothTiltX,
              rotateY: smoothTiltY,
              transformPerspective: 1100,
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, rgba(103, 232, 249, 0.12), transparent 68%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

interface TimelineRevealRowProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

export function TimelineRevealRow({
  children,
  index = 0,
  className = '',
}: TimelineRevealRowProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 24, filter: 'blur(5px)' }
      }
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.62,
        delay: Math.min(index * 0.07, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface InteractivePortraitProps {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export function InteractivePortrait({ src, alt, title, subtitle }: InteractivePortraitProps) {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 22 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 8);
    rotateX.set(-py * 8);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      style={
        prefersReduced
          ? undefined
          : {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1000,
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="liquid-glass relative h-full w-full overflow-hidden rounded-[24px] will-change-transform"
    >
      {!imgError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-[center_58%] transition-transform duration-700 hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full min-h-[360px] items-center justify-center p-8 text-center">
          <div>
            <p className="font-display text-2xl font-bold text-[#eef3fb]">{title}</p>
            <p className="mt-2 text-sm text-[#aab7ca]">{subtitle}</p>
          </div>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080d19]/92 via-[#080d19]/45 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="font-display text-sm font-bold text-[#eef3fb]">{title}</p>
        <p className="mt-0.5 text-xs text-[#cbd5e1]">{subtitle}</p>
      </div>
    </motion.div>
  );
}

interface ScrollSplitStatementProps {
  topLine: string;
  bottomLine: string;
}

export function ScrollSplitStatement({ topLine, bottomLine }: ScrollSplitStatementProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="overflow-hidden bg-[#0b1324] px-5 py-12 sm:px-8 sm:py-16">
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-5xl text-center"
      >
        <p className="font-mono-tech text-xs tracking-widest text-[#67e8f9]">
          ENGINEERING PHILOSOPHY
        </p>
        <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-[#eef3fb] sm:text-4xl lg:text-5xl">
          {topLine}
        </p>
        <p className="mt-2.5 text-base text-[#aab7ca] sm:text-lg">{bottomLine}</p>
      </motion.div>
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    const clampedX = Math.max(-10, Math.min(10, offsetX * strength));
    const clampedY = Math.max(-8, Math.min(8, offsetY * strength));
    x.set(clampedX);
    y.set(clampedY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedMetricValueProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

export function AnimatedMetricValue({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  delayMs = 0,
  durationMs = 1250,
  className = '',
}: AnimatedMetricValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    let rafId = 0;
    let startTime = 0;
    const timeoutId = window.setTimeout(() => {
      const step = (now: number) => {
        if (!startTime) startTime = now;
        const progress = Math.min((now - startTime) / durationMs, 1);
        // Smooth ease-out quartic curve so digits settle crisply into final value
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayValue(value * eased);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };
      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(rafId);
    };
  }, [isInView, value, delayMs, durationMs, prefersReduced]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface LaserSectionDividerProps {
  variant?: 'default' | 'glow-line';
}

export function LaserSectionDivider({ variant = 'default' }: LaserSectionDividerProps) {
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(dividerRef, { amount: 0.4 });
  const isGlowLine = variant === 'glow-line';

  return (
    <div
      ref={dividerRef}
      aria-hidden="true"
      className={`relative w-full overflow-hidden ${
        isGlowLine
          ? 'bg-gradient-to-b from-[#0b1324] via-[#091020] to-[#080d19] py-3.5'
          : 'bg-[#080d19] py-1'
      }`}
    >
      {/* Subtle laser-grid ruler ticks */}
      <div
        className="mx-auto h-2 max-w-7xl opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(103, 232, 249, 0.35) 0 1px, transparent 1px 48px)',
          maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
        }}
      />

      {/* Base architectural hairline with viewport-triggered horizontal cyan glow pulse */}
      <div className="relative h-px w-full bg-slate-400/15">
        {/* Soft horizontal cyan glow aura that blooms & gently pulses on viewport entry */}
        <motion.div
          initial={prefersReduced ? { opacity: 0.28, scaleX: 1 } : { opacity: 0, scaleX: 0.3 }}
          animate={
            prefersReduced
              ? { opacity: 0.28, scaleX: 1 }
              : isInView
                ? {
                    opacity: isGlowLine
                      ? [0.26, 0.85, 0.34, 0.7, 0.28]
                      : [0.18, 0.72, 0.26, 0.56, 0.22],
                    scaleX: [0.45, 1, 0.96, 1, 0.94],
                  }
                : { opacity: 0, scaleX: 0.3 }
          }
          transition={
            prefersReduced
              ? { duration: 0.2 }
              : isInView
                ? {
                    duration: 3.8,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'mirror',
                  }
                : { duration: 0.45, ease: 'easeOut' }
          }
          className={`pointer-events-none absolute -top-2.5 inset-x-0 mx-auto h-6 w-4/5 max-w-5xl origin-center bg-gradient-to-r from-transparent ${
            isGlowLine ? 'via-[#67e8f9]/55' : 'via-[#67e8f9]/40'
          } to-transparent blur-md will-change-transform`}
        />

        {/* Core horizontal laser line with subtle cyan surge on entry */}
        <motion.div
          initial={prefersReduced ? { scaleX: 1, opacity: 0.75 } : { scaleX: 0, opacity: 0.2 }}
          animate={
            prefersReduced
              ? { scaleX: 1, opacity: 0.75 }
              : isInView
                ? {
                    scaleX: 1,
                    opacity: [0.45, 1, 0.65, 0.92, 0.55],
                  }
                : { scaleX: 0.4, opacity: 0.15 }
          }
          transition={
            prefersReduced
              ? { duration: 0.2 }
              : isInView
                ? {
                    scaleX: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
                    opacity: {
                      duration: 3.8,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatType: 'mirror',
                    },
                  }
                : { duration: 0.45, ease: 'easeOut' }
          }
          className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#67e8f9]/80 to-transparent shadow-[0_0_14px_rgba(103,232,249,0.5)]"
        />

        {/* Animated cyan laser scanline sweep (active while in viewport) */}
        {!prefersReduced && isInView && (
          <motion.div
            initial={{ x: '-25%', opacity: 0 }}
            animate={{ x: ['-25%', '125%'], opacity: [0, 0.85, 0.85, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-[#67e8f9] to-transparent shadow-[0_0_14px_rgba(103,232,249,0.65)]"
          />
        )}

        {/* Secondary counter-sweep & centered technical reticle diamond for glow-line page breaks */}
        {isGlowLine && !prefersReduced && isInView && (
          <motion.div
            initial={{ x: '125%', opacity: 0 }}
            animate={{ x: ['125%', '-25%'], opacity: [0, 0.6, 0.6, 0] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: 'linear', delay: 1.2 }}
            className="absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent shadow-[0_0_12px_rgba(56,189,248,0.55)]"
          />
        )}

        {isGlowLine && (
          <motion.span
            initial={prefersReduced ? { opacity: 0.85, scale: 1 } : { opacity: 0, scale: 0.5 }}
            animate={
              prefersReduced
                ? { opacity: 0.85, scale: 1 }
                : isInView
                  ? { opacity: [0.55, 1, 0.55], scale: [0.92, 1.12, 0.92] }
                  : { opacity: 0, scale: 0.5 }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#67e8f9] bg-[#080d19] shadow-[0_0_10px_rgba(103,232,249,0.75)]"
          />
        )}
      </div>
    </div>
  );
}

interface FullBodyCutoutStageProps {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export function FullBodyCutoutStage({
  src,
  alt,
  title,
  subtitle,
}: FullBodyCutoutStageProps) {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const shiftX = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 170, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 170, damping: 24 });
  const smoothShiftX = useSpring(shiftX, { stiffness: 170, damping: 24 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 8);
    rotateX.set(-py * 6);
    shiftX.set(px * 10);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    shiftX.set(0);
  };

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 28, filter: 'blur(6px)' }
      }
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      style={
        prefersReduced
          ? undefined
          : {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1100,
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="liquid-glass relative flex h-[470px] flex-col justify-end overflow-hidden rounded-[28px] will-change-transform sm:h-[530px]"
    >
      {/* Subtle Industrial Coordinate Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(103,232,249,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(103,232,249,0.16) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(ellipse at 50% 42%, black 30%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 42%, black 30%, transparent 78%)',
        }}
      />

      {/* Soft Cyan Studio Rim Backlight behind Silhouette */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: smoothShiftX }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(103,232,249,0.22),rgba(56,189,248,0.08)_38%,transparent_72%)]"
      />

      {/* Perspective Grounding Plinth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-16 h-12 rounded-full bg-[#38bdf8]/20 blur-xl"
      />

      {!imgError ? (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          style={prefersReduced ? undefined : { x: smoothShiftX }}
          className="relative z-10 mx-auto h-[90%] w-full object-contain object-bottom px-4 pt-4 drop-shadow-[0_24px_38px_rgba(2,6,23,0.75)] transition-transform duration-500 hover:scale-[1.02]"
        />
      ) : (
        <div className="relative z-10 flex flex-1 items-center justify-center p-8 text-center">
          <div>
            <p className="font-display text-2xl font-bold text-[#eef3fb]">{title}</p>
            <p className="mt-2 text-sm text-[#aab7ca]">{subtitle}</p>
          </div>
        </div>
      )}

      {/* Grounded Liquid Glass Pedestal Nameplate */}
      <div className="relative z-20 border-t border-white/15 bg-[#080d19]/75 px-5 py-4 backdrop-blur-md">
        <p className="font-display text-sm font-bold text-[#eef3fb]">{title}</p>
        <p className="mt-0.5 text-xs text-[#cbd5e1]">{subtitle}</p>
      </div>
    </motion.div>
  );
}
