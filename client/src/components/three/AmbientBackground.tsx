import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  opacity: number;
  color: string;
  speed: number;
  phase: number;
}

const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let particles: Particle[] = [];
    let rafId = 0;
    let time = 0;
    let scrollOffset = window.scrollY;

    const palette = [
      '6, 182, 212',   // cyan
      '59, 130, 246',  // electric blue
      '168, 85, 247',  // purple
    ];

    const initParticles = () => {
      const density = isMobile ? 0.00005 : 0.00009;
      const count = Math.min(140, Math.floor(canvas.width * canvas.height * density));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 0.7 + 0.3,
        size: Math.random() * 1.6 + 0.45,
        opacity: Math.random() * 0.55 + 0.15,
        color: palette[i % palette.length],
        speed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const onScroll = () => {
      scrollOffset = window.scrollY;
    };

    const draw = () => {
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        const twinkle = reducedMotion
          ? p.opacity
          : p.opacity * (0.55 + 0.45 * Math.sin(time * p.speed + p.phase));

        const yPos = ((p.y - scrollOffset * 0.08 * p.z) % canvas.height + canvas.height) % canvas.height;

        ctx.beginPath();
        ctx.arc(p.x, yPos, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${twinkle})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle deep-space ambient gradient orbs */}
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-cyan-500/[0.06] blur-[130px]" />
      <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-purple-600/[0.06] blur-[130px]" />
      <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] rounded-full bg-blue-600/[0.05] blur-[140px]" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default AmbientBackground;
