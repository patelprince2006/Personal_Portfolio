import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ArrowUpRight, Layers, CheckCircle2, Eye, X } from 'lucide-react';
import { GithubIcon } from '@/components/ui3d/SocialIcons';
import { projects, type ProjectItem } from '@/data/portfolioData';
import TiltCard3D from '@/components/ui3d/TiltCard3D';
import ProjectPreviewGraphic from '@/components/ui3d/ProjectPreviewGraphic';

export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 text-xs font-mono tracking-wider text-cyan-300 uppercase mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">
            Featured Projects
          </h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto text-sm sm:text-base">
            Real-world software engineering, ML, and full-stack applications I have designed and built
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-7">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="h-full"
            >
              <TiltCard3D
                glowColor={idx % 2 === 0 ? 'cyan' : 'purple'}
                maxTilt={6}
                className="p-5 sm:p-6 h-full flex flex-col"
              >
                {/* Interactive Product Preview */}
                <div className="mb-5">
                  <ProjectPreviewGraphic
                    variant={project.previewVariant}
                    title={project.title}
                  />
                </div>

                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5 group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Inspect ${project.title} details`}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs font-medium text-slate-200 hover:text-white hover:border-cyan-400/40 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-cyan-400" />
                    Details
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-white/[0.04] text-cyan-200 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_16px_rgba(6,182,212,0.3)] hover:shadow-[0_0_24px_rgba(6,182,212,0.5)] transition-all"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border border-cyan-400/35 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 transition-all"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {!project.liveUrl && !project.githubUrl && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                      <Layers className="w-3.5 h-3.5 text-cyan-400" />
                      Designed, Developed &amp; Tested
                    </span>
                  )}
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Inspection Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#090f20] p-6 sm:p-7 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-8">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-1">
                  {activeProject.category} · {activeProject.subtitle}
                </div>
                <h3 id="project-modal-title" className="text-2xl font-bold text-white">
                  {activeProject.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mt-2">
                  {activeProject.description}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <ProjectPreviewGraphic
                  variant={activeProject.previewVariant}
                  title={activeProject.title}
                />

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono rounded-md bg-white/[0.06] text-cyan-200 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(activeProject.liveUrl || activeProject.githubUrl) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950"
                      >
                        Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border border-cyan-400/35 bg-cyan-500/10 text-cyan-300"
                      >
                        <GithubIcon className="w-3.5 h-3.5" /> Source Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
