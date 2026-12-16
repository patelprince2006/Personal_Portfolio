import React from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Globe,
  Calendar,
  MapPin,
  GraduationCap,
  Puzzle,
  Lightbulb,
  Users,
  Clock,
  Zap,
} from 'lucide-react';
import { profileData, personalSkills } from '@/data/portfolioData';
import TiltCard3D from '@/components/ui3d/TiltCard3D';
import logoImg from '../../../image.png';

const softSkillIcons = [
  <Puzzle key="puzzle" className="w-5 h-5" />,
  <Lightbulb key="light" className="w-5 h-5" />,
  <Users key="users" className="w-5 h-5" />,
  <Clock key="clock" className="w-5 h-5" />,
];

const detailIcons = [
  <Globe key="nat" className="w-4 h-4" />,
  <User key="gen" className="w-4 h-4" />,
  <Calendar key="dob" className="w-4 h-4" />,
  <Globe key="lang" className="w-4 h-4" />,
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 text-xs font-mono tracking-wider text-cyan-300 uppercase mb-4">
            <User className="w-3.5 h-3.5" />
            About Me
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">
            Personal Profile
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 3D Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <TiltCard3D glowColor="cyan" className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 mb-6 border-b border-white/10">
                <div className="relative w-16 h-16 shrink-0">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 blur-md opacity-45" />
                  <img
                    src={logoImg}
                    alt={profileData.fullName}
                    className="relative w-16 h-16 rounded-2xl object-contain bg-slate-900/90 border border-white/15 p-1"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{profileData.fullName}</h3>
                  <p className="text-sm font-mono text-cyan-300 mt-0.5">
                    Full Stack Web Developer · B.Tech. (C.E.)
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                    <span>Charotar University (7.69 CGPA up to Sem 4)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed mb-7">
                {profileData.bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
                {profileData.personalDetails.map((detail, i) => (
                  <div
                    key={detail.label}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-white/10 bg-white/[0.03]"
                  >
                    <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-300">
                      {detailIcons[i]}
                    </span>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                        {detail.label}
                      </span>
                      <span className="text-sm font-medium text-white">{detail.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.03] text-xs sm:text-sm text-slate-300">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-cyan-400" />
                <span>{profileData.address}</span>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Right Personal Skills Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-400/25 bg-purple-500/10 text-xs font-mono tracking-wider text-purple-300 uppercase mb-1">
              <Zap className="w-3.5 h-3.5" />
              Soft Skills
            </div>
            <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-4">
              Personal Strengths
            </h3>

            <div className="space-y-4">
              {personalSkills.map((skill, idx) => (
                <TiltCard3D
                  key={skill.title}
                  glowColor={idx % 2 === 0 ? 'cyan' : 'purple'}
                  maxTilt={6}
                  className="p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/15 to-purple-500/15 border border-white/10 text-cyan-300 shrink-0">
                      {softSkillIcons[idx]}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm uppercase tracking-wide">
                        {skill.title}
                      </h4>
                      <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
