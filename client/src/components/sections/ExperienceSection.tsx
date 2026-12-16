import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Award,
  Calendar,
  School,
  FileCheck,
  Lightbulb,
  Trophy,
  Hash,
} from 'lucide-react';
import { internships, education, achievements } from '@/data/portfolioData';
import TiltCard3D from '@/components/ui3d/TiltCard3D';

type TimelineFilter = 'all' | 'experience' | 'education' | 'certifications';

export const ExperienceSection: React.FC = () => {
  const [filter, setFilter] = useState<TimelineFilter>('all');

  const showExperience = filter === 'all' || filter === 'experience';
  const showEducation = filter === 'all' || filter === 'education';
  const showCertifications = filter === 'all' || filter === 'certifications';

  return (
    <section id="experience" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 text-xs font-mono tracking-wider text-cyan-300 uppercase mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            Background &amp; Credentials
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">
            Experience, Education &amp; Certifications
          </h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto text-sm sm:text-base">
            My internship experience, academic foundation, and verified technical credentials
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {(
            [
              { id: 'all', label: 'All Timeline' },
              { id: 'experience', label: 'Experience' },
              { id: 'education', label: 'Education' },
              { id: 'certifications', label: 'Certifications' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                filter === tab.id
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Vertical 3D Timeline */}
        {(showExperience || showEducation) && (
          <div className="relative mb-16">
            {/* Glowing timeline rail */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-7 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400 via-purple-500/60 to-transparent"
            />

            <div className="space-y-6">
              {/* Internship */}
              {showExperience &&
                internships.map((intern) => (
                  <motion.div
                    key={intern.company}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="relative md:pl-16"
                  >
                    <div
                      aria-hidden="true"
                      className="hidden md:flex absolute left-4 top-6 w-6 h-6 rounded-full bg-slate-950 border-2 border-cyan-400 items-center justify-center shadow-[0_0_16px_rgba(6,182,212,0.75)]"
                    >
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    </div>

                    <TiltCard3D glowColor="cyan" maxTilt={4} className="p-6 sm:p-7">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 shrink-0">
                            <Briefcase className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                              Internship Experience
                            </span>
                            <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                              {intern.role} &mdash; {intern.company}
                            </h3>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-cyan-200">
                            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                            {intern.period}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                            {intern.duration}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-2 text-sm text-slate-300 pl-1">
                        {intern.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </TiltCard3D>
                  </motion.div>
                ))}

              {/* Education */}
              {showEducation &&
                [...education].reverse().map((edu, idx) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="relative md:pl-16"
                  >
                    <div
                      aria-hidden="true"
                      className="hidden md:flex absolute left-4 top-6 w-6 h-6 rounded-full bg-slate-950 border-2 border-purple-400 items-center justify-center shadow-[0_0_16px_rgba(168,85,247,0.65)]"
                    >
                      <span className="w-2 h-2 rounded-full bg-purple-400" />
                    </div>

                    <TiltCard3D glowColor="purple" maxTilt={4} className="p-6 sm:p-7">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-400/25 text-purple-300 shrink-0">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5 mb-1">
                              <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-300">
                                <Calendar className="w-3 h-3 text-purple-300" />
                                {edu.year}
                              </span>
                            </div>
                            <div className="space-y-1 text-sm text-slate-300">
                              <p className="flex items-center gap-2">
                                <School className="w-4 h-4 text-purple-300/80 shrink-0" />
                                <span>{edu.institute}</span>
                              </p>
                              <p className="flex items-center gap-2 text-slate-400">
                                <Award className="w-4 h-4 text-purple-300/80 shrink-0" />
                                <span>{edu.board}</span>
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                            <Hash className="w-4 h-4" />
                            {edu.score}
                          </span>
                        </div>
                      </div>
                    </TiltCard3D>
                  </motion.div>
                ))}
            </div>
          </div>
        )}

        {/* Certifications, Workshops & Hackathons */}
        {showCertifications && (
          <div>
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-6 flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-cyan-400" />
              Certifications, Workshops &amp; Hackathons
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {achievements.map((item, idx) => {
                const icon =
                  item.type === 'Certified Course' ? (
                    <FileCheck className="w-5 h-5" />
                  ) : item.type === 'Workshop' ? (
                    <Lightbulb className="w-5 h-5" />
                  ) : (
                    <Trophy className="w-5 h-5" />
                  );

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="h-full"
                  >
                    <TiltCard3D
                      glowColor={idx % 2 === 0 ? 'cyan' : 'purple'}
                      maxTilt={6}
                      className="p-5 h-full"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-400/20 text-cyan-300 shrink-0">
                          {icon}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                            {item.type}
                          </span>
                          <h4 className="text-sm font-semibold text-white mt-1 leading-snug">
                            {item.title}
                          </h4>
                          {item.provider && (
                            <p className="text-xs text-slate-400 mt-1.5">{item.provider}</p>
                          )}
                        </div>
                      </div>
                    </TiltCard3D>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
