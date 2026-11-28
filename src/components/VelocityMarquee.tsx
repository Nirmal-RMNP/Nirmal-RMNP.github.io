import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

interface VelocityMarqueeProps {
  items: string[];
  baseVelocity?: number;
  reverse?: boolean;
  outlined?: boolean;
}

export function VelocityMarquee({
  items,
  baseVelocity = -1.4,
  reverse = false,
  outlined = false,
}: VelocityMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 60,
    stiffness: 240,
  });

  const velocityBoost = useTransform(smoothVelocity, [-1500, 0, 1500], [-0.9, 0, 0.9]);
  const directionFactor = useRef<number>(reverse ? 1 : -1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const dt = Math.min(delta, 50) / 1000;
    const baseStep = directionFactor.current * Math.abs(baseVelocity) * dt;
    const extraStep = directionFactor.current * Math.abs(velocityBoost.get()) * dt;

    let next = baseX.get() + baseStep + extraStep;
    if (next <= -25) next += 25;
    if (next > 0) next -= 25;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="overflow-hidden whitespace-nowrap py-2.5 select-none">
      <motion.div
        style={prefersReduced ? undefined : { x }}
        className="flex w-max items-center will-change-transform"
      >
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span
              className={`px-6 font-display text-xl font-bold uppercase tracking-wider sm:px-9 sm:text-3xl lg:text-4xl ${
                outlined
                  ? idx % 2 === 0
                    ? 'text-stroke-light'
                    : 'text-[#eef3fb]/85'
                  : idx % 2 === 1
                  ? 'text-[#67e8f9]'
                  : 'text-[#eef3fb]'
              }`}
            >
              {item}
            </span>
            <span aria-hidden="true" className="font-mono-tech text-xs text-[#38bdf8]/80">
              ·
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
