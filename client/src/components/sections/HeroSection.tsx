import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Mail,
  Phone,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui3d/SocialIcons';
import { profileData } from '@/data/portfolioData';
import MagneticButton from '@/components/ui3d/MagneticButton';

const HeroScene3D = lazy(() => import('@/components/three/HeroScene3D'));

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

function useTypingEffect(text: string, speed = 75) {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayText(text.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    const blink = setInterval(() => setShowCursor((prev) => !prev), 530);
    return () => clearInterval(blink);
  }, []);

  return { displayText, showCursor };
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { displayText: typedRole, showCursor } = useTypingEffect(profileData.role, 70);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 3D Interactive WebGL Backdrop */}
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      {/* Subtle radial readability vignette over 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050814]/90 via-[#050814]/55 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-md text-xs font-mono tracking-wider text-cyan-300 mb-6 shadow-[0_0_24px_rgba(6,182,212,0.18)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{profileData.fullName}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white mb-4 leading-[1.06]"
          >
            HI, I&apos;M{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              PRINCE
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide mb-6 min-h-[2.25rem]"
          >
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              {typedRole}
            </span>
            <span
              className={`inline-block w-[3px] h-6 sm:h-8 ml-1 bg-cyan-400 align-middle ${
                showCursor ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-75`}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mb-9"
          >
            {profileData.heroDescription}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-10"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate('#projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_28px_rgba(6,182,212,0.38)] hover:shadow-[0_0_38px_rgba(6,182,212,0.6)] transition-all"
              >
                View My Projects
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href={profileData.resumeUrl}
                download="Patel_Prince_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-cyan-400/40 bg-white/[0.04] backdrop-blur-md text-cyan-300 font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-cyan-400/15 hover:border-cyan-300 transition-all"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] backdrop-blur-md text-slate-200 font-semibold text-xs sm:text-sm uppercase tracking-wider hover:text-white hover:border-white/35 hover:bg-white/[0.07] transition-all"
              >
                Contact Me
              </button>
            </MagneticButton>
          </motion.div>

          {/* Direct Contact & Social Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-300"
          >
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              {profileData.email}
            </a>
            <a
              href={profileData.phoneHref}
              className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              {profileData.phone}
            </a>
            <div className="flex items-center gap-3 pt-1 sm:pt-0">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => onNavigate('#about')}
        aria-label="Scroll to About section"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-slate-400 hover:text-cyan-300 transition-colors"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">Explore</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
};

export default HeroSection;
