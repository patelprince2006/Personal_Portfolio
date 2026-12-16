import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui3d/SocialIcons';
import logoImg from '../../../image.png';
import { profileData } from '@/data/portfolioData';
import { navItems } from './Navbar';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040711]/85 backdrop-blur-xl py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="Prince logo"
            className="w-7 h-7 rounded-full object-contain border border-cyan-400/40"
          />
          <div>
            <span className="text-sm font-bold tracking-wide text-white block">
              PRINCE<span className="text-cyan-400">.DEV</span>
            </span>
            <span className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {profileData.fullName}. All rights reserved.
            </span>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => onNavigate(item.href)}
              className="text-xs uppercase tracking-wider text-slate-400 hover:text-cyan-300 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email Prince"
            className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
