import React, { useRef, useState, useCallback, useEffect } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'purple' | 'blue';
  maxTilt?: number;
}

const glowMap = {
  cyan: 'rgba(6, 182, 212, 0.16)',
  purple: 'rgba(168, 85, 247, 0.16)',
  blue: 'rgba(59, 130, 246, 0.16)',
};

const borderGlowMap = {
  cyan: 'rgba(6, 182, 212, 0.45)',
  purple: 'rgba(168, 85, 247, 0.45)',
  blue: 'rgba(59, 130, 246, 0.45)',
};

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  glowColor = 'cyan',
  maxTilt = 8,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const [interactive, setInteractive] = useState(true);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (coarse || reduced) {
      setInteractive(false);
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!interactive || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);

      setTransform(
        `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
      );
      setSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        opacity: 1,
      });
    },
    [interactive, maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: interactive ? transform : undefined,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative rounded-2xl border border-white/10 bg-[#0b1120]/75 backdrop-blur-xl transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {/* Dynamic cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, ${glowMap[glowColor]}, transparent 65%)`,
        }}
      />

      {/* Animated subtle border highlight on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: `inset 0 0 0 1px ${borderGlowMap[glowColor]}, 0 14px 40px -15px ${glowMap[glowColor]}`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export default TiltCard3D;
