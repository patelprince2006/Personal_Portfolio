import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Code2, Server, Database, Compass } from 'lucide-react';
import { services } from '@/data/portfolioData';
import TiltCard3D from '@/components/ui3d/TiltCard3D';

const serviceIcons: Record<string, React.ReactNode> = {
  fullstack: <Layers className="w-6 h-6" />,
  'react-ui': <Code2 className="w-6 h-6" />,
  'backend-api': <Server className="w-6 h-6" />,
  'database-design': <Database className="w-6 h-6" />,
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-400/25 bg-purple-500/10 text-xs font-mono tracking-wider text-purple-300 uppercase mb-4">
            <Compass className="w-3.5 h-3.5" />
            Specialization
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">
            What I Build
          </h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto text-sm sm:text-base">
            Core engineering capabilities tailored for full-stack web applications
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="h-full"
            >
              <TiltCard3D glowColor={service.accent} maxTilt={7} className="p-6 h-full flex flex-col">
                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/15 to-purple-500/15 border border-white/10 text-cyan-300 w-fit mb-5">
                  {serviceIcons[service.id]}
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wide mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-white/[0.04] text-cyan-200 border border-white/10"
                    >
                      {tech}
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

export default ServicesSection;
