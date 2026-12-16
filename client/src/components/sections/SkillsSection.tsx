import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Server, Wrench, Cpu } from 'lucide-react';
import { skillCategories } from '@/data/portfolioData';
import TiltCard3D from '@/components/ui3d/TiltCard3D';

const categoryIcons: Record<string, React.ReactNode> = {
  frontend: <Globe className="w-5 h-5" />,
  backend: <Server className="w-5 h-5" />,
  database: <Database className="w-5 h-5" />,
  languages: <Code className="w-5 h-5" />,
  tools: <Wrench className="w-5 h-5" />,
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 text-xs font-mono tracking-wider text-cyan-300 uppercase mb-4">
            <Cpu className="w-3.5 h-3.5" />
            Expertise
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">
            Technical Skills
          </h2>
          <p className="text-slate-300 mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Technologies and tools I use to architect and ship modern web applications
          </p>
        </motion.div>

        {/* Category filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              selectedCategory === 'all'
                ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === cat.id
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>

        {/* 3D Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="h-full"
            >
              <TiltCard3D glowColor={cat.accent} className="p-6 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/15 to-purple-500/15 border border-white/10 text-cyan-300">
                    {categoryIcons[cat.id]}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {cat.items.length} {cat.items.length === 1 ? 'Tech' : 'Techs'}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-2">
                  {cat.category}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mb-5 leading-relaxed">
                  {cat.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] text-slate-100 border border-white/10 group-hover:border-cyan-400/30 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
