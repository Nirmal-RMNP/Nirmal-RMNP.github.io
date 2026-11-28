import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

const LOAD_DURATION_MS = 2150;
const CURTAIN_DISMISS_MS = 2450;

export function IntroCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    let rafId = 0;
    const startTime = performance.now() + 180;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const t = Math.min(1, elapsed / LOAD_DURATION_MS);
      // Smooth easeOutCubic curve so progress decelerates gracefully toward 100%
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, CURTAIN_DISMISS_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#060a14] px-6 text-[#eef3fb]"
        >
          <motion.div
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono-tech text-xs tracking-widest text-[#67e8f9]"
            >
              PORTFOLIO · SRI LANKA
            </motion.p>

            <div className="mt-3 overflow-hidden">
              <motion.p
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl font-extrabold tracking-tight text-[#eef3fb] sm:text-4xl"
              >
                {PROFILE.name}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#94a3b8]"
            >
              Instrumentation &amp; Automation
            </motion.p>

            <div className="mx-auto mt-6 w-56 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: LOAD_DURATION_MS / 1000,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full origin-left bg-gradient-to-r from-[#67e8f9] via-[#38bdf8] to-[#93c5fd]"
                />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="mt-2.5 flex items-center justify-between font-mono-tech text-[11px] text-[#94a3b8]"
              >
                <span>INITIALIZING STAGE</span>
                <span className="tabular-nums text-[#67e8f9]">
                  {String(progress).padStart(2, '0')}%
                </span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
