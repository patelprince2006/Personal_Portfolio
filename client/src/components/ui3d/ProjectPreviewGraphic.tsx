import React from 'react';
import type { ProjectItem } from '@/data/portfolioData';

interface ProjectPreviewGraphicProps {
  variant: ProjectItem['previewVariant'];
  title: string;
}

export const ProjectPreviewGraphic: React.FC<ProjectPreviewGraphicProps> = ({
  variant,
  title,
}) => {
  const styles: Record<
    ProjectItem['previewVariant'],
    {
      gradient: string;
      accent: string;
      secondary: string;
      badge: string;
      metrics: [string, string];
    }
  > = {
    ration: {
      gradient: 'from-cyan-950/90 via-slate-900 to-blue-950/90',
      accent: '#22d3ee',
      secondary: '#3b82f6',
      badge: 'PROTOTYPE // PL/SQL',
      metrics: ['QUOTA LEDGER', 'FPS PORTAL'],
    },
    solvex: {
      gradient: 'from-purple-950/90 via-slate-900 to-indigo-950/90',
      accent: '#a855f7',
      secondary: '#22d3ee',
      badge: 'LIGHTGBM // 21-CLASS NLP',
      metrics: ['98.52% ACC', 'AUTO ROUTING'],
    },
    tripnexus: {
      gradient: 'from-sky-950/90 via-slate-900 to-cyan-950/90',
      accent: '#38bdf8',
      secondary: '#818cf8',
      badge: 'LIVE // PHP + MYSQL',
      metrics: ['FLIGHTS & STAYS', 'CRUD ENGINE'],
    },
    quickbite: {
      gradient: 'from-emerald-950/80 via-slate-900 to-cyan-950/90',
      accent: '#2dd4bf',
      secondary: '#38bdf8',
      badge: 'MERN STACK // API',
      metrics: ['MENU & CART', 'ORDER FLOW'],
    },
  };

  const cfg = styles[variant];

  return (
    <div
      className={`relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${cfg.gradient}`}
      aria-label={`${title} product preview`}
    >
      {/* Subtle 3D perspective grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, ${cfg.accent}22 1px, transparent 1px), linear-gradient(to bottom, ${cfg.accent}22 1px, transparent 1px)`,
          backgroundSize: '22px 22px',
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl opacity-35 transition-transform duration-500 group-hover:scale-125"
        style={{ background: cfg.accent }}
      />

      {/* Mini browser/app window mockup */}
      <div className="relative z-10 h-full p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400/80" />
            <span className="w-2 h-2 rounded-full bg-amber-400/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
          </div>
          <span
            className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-full border bg-black/40"
            style={{ color: cfg.accent, borderColor: `${cfg.accent}44` }}
          >
            {cfg.badge}
          </span>
        </div>

        {/* Center schematic UI */}
        <div className="my-auto grid grid-cols-12 gap-2 items-center pt-2">
          <div className="col-span-7 space-y-2 rounded-lg border border-white/10 bg-black/35 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-sm"
                style={{ backgroundColor: cfg.accent }}
              />
              <div className="h-2 w-20 rounded bg-white/25" />
            </div>
            <div className="h-1.5 w-full rounded bg-white/10" />
            <div className="h-1.5 w-4/5 rounded bg-white/10" />
            <div className="flex gap-1.5 pt-1">
              <span
                className="h-4 px-2 rounded text-[9px] font-mono flex items-center"
                style={{
                  backgroundColor: `${cfg.accent}22`,
                  color: cfg.accent,
                }}
              >
                {cfg.metrics[0]}
              </span>
            </div>
          </div>

          <div className="col-span-5 space-y-2 rounded-lg border border-white/10 bg-black/35 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0.5">
            <svg viewBox="0 0 80 42" className="w-full h-9 overflow-visible">
              <polyline
                fill="none"
                stroke={cfg.accent}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2,34 18,26 32,30 48,14 64,18 78,6"
              />
              <circle cx="78" cy="6" r="3" fill={cfg.secondary} />
            </svg>
            <div
              className="text-[9px] font-mono truncate text-center py-0.5 rounded bg-white/5"
              style={{ color: cfg.secondary }}
            >
              {cfg.metrics[1]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPreviewGraphic;
