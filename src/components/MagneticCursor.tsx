import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);

      const target = event.target as HTMLElement | null;
      if (!target) return;
      const cursorHost = target.closest<HTMLElement>('[data-cursor]');
      const interactive = target.closest('a, button, [role="tab"], [data-cursor]');

      setIsHoveringInteractive(Boolean(interactive));
      setCursorLabel(cursorHost?.dataset.cursor || null);
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [rawX, rawY]);

  return (
    <>
      {enabled && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ x: rawX, y: rawY }}
            className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2"
          >
            <div
              className={`h-2 w-2 rounded-full bg-[#67e8f9] transition-transform duration-150 ${
                isPressed ? 'scale-50' : isHoveringInteractive ? 'scale-0' : 'scale-100'
              }`}
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ x: ringX, y: ringY }}
            className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2"
          >
            <div
              className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
                cursorLabel
                  ? 'h-16 w-16 border-[#67e8f9] bg-[#67e8f9] text-[#07111e]'
                  : isHoveringInteractive
                  ? 'h-12 w-12 border-[#67e8f9]/80 bg-[#67e8f9]/10'
                  : 'h-8 w-8 border-[#eef3fb]/35 bg-transparent'
              } ${isPressed ? 'scale-90' : 'scale-100'}`}
            >
              {cursorLabel && (
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider">
                  {cursorLabel}
                </span>
              )}
            </div>
          </motion.div>
        </>
      )}
    </>
  );
}
