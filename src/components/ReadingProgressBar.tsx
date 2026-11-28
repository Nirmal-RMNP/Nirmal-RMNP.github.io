import { useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export function ReadingProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = Math.round(Math.min(1, Math.max(0, latest)) * 100);
    setPercent((prev) => (prev === next ? prev : next));
  });

  return (
    <div
      role="progressbar"
      aria-label="Portfolio reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-white/[0.08]"
    >
      <motion.div
        style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#67e8f9] via-[#38bdf8] to-[#818cf8] shadow-[0_0_10px_rgba(103,232,249,0.5)] will-change-transform"
      />
    </div>
  );
}
