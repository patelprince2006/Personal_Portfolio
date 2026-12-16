import React, { useState, useEffect, useCallback } from 'react';
import PageMeta from '@/components/common/PageMeta';
import AmbientBackground from '@/components/three/AmbientBackground';
import CustomCursor from '@/components/ui3d/CustomCursor';
import Navbar, { navItems } from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = navItems.map((item) => item.href.slice(1));
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const id = href.startsWith('#') ? href.slice(1) : href;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#050814] text-white relative overflow-x-hidden font-montserrat selection:bg-cyan-400/30 selection:text-cyan-200">
      <PageMeta
        title="Patel Prince Sanjaykumar | Full Stack Web Developer"
        description="Interactive 3D developer portfolio of Patel Prince Sanjaykumar showcasing full-stack web applications, technical skills, internship experience, education, and resume."
      />

      <AmbientBackground />
      <CustomCursor />

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ServicesSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
};

export default Portfolio;
