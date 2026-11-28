import { useEffect, useRef } from 'react';

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.65;
    let pointerY = 0.35;
    let targetX = 0.65;
    let targetY = 0.35;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = (event.clientX - rect.left) / rect.width;
      targetY = (event.clientY - rect.top) / rect.height;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const draw = () => {
      time += 0.008;
      pointerX += (targetX - pointerX) * 0.04;
      pointerY += (targetY - pointerY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const scrollOffset = Math.min(window.scrollY / 900, 1);

      // Soft studio gradient orb 1 (reactive to cursor)
      const orb1X = width * (0.25 + pointerX * 0.45);
      const orb1Y = height * (0.2 + pointerY * 0.4 - scrollOffset * 0.15);
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, width * 0.55);
      grad1.addColorStop(0, 'rgba(204, 255, 0, 0.11)');
      grad1.addColorStop(0.45, 'rgba(56, 189, 248, 0.06)');
      grad1.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // Soft studio gradient orb 2 (drifting counter-phase)
      const orb2X = width * (0.75 + Math.cos(time * 0.9) * 0.14);
      const orb2Y = height * (0.65 + Math.sin(time * 0.7) * 0.14);
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, width * 0.5);
      grad2.addColorStop(0, 'rgba(139, 92, 246, 0.12)');
      grad2.addColorStop(0.5, 'rgba(14, 165, 233, 0.05)');
      grad2.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural wave field lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      const lineCount = 6;
      for (let i = 0; i < lineCount; i++) {
        ctx.beginPath();
        const baseY = (height / (lineCount + 1)) * (i + 1);
        for (let x = 0; x <= width; x += 36) {
          const distToPointer = Math.abs(x / width - pointerX);
          const influence = Math.max(0, 1 - distToPointer * 2.2) * 28;
          const y =
            baseY +
            Math.sin(x * 0.005 + time * 1.4 + i * 0.8) * 18 +
            (pointerY - 0.5) * influence;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
