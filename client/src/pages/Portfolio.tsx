import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import StarfieldBackground from '../components/StarfieldBackground';
import logoImg from '../../image.png';
import {
  Mail,
  Phone,
  MapPin,
  Code,
  Database,
  Monitor,
  Globe,
  GraduationCap,
  Calendar,
  School,
  Award,
  Briefcase,
  Menu,
  X,
  ChevronRight,
  User,
  Layers,
  Trophy,
  FileCheck,
  Lightbulb,
  Users,
  Clock,
  Puzzle,
  BookOpen,
  Hash,
  PhoneCall,
  ArrowUpRight,
  Zap,
  Cpu,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

const skills = [
  {
    category: 'Languages',
    icon: <Code className="w-5 h-5" />,
    items: ['C', 'C++','java','python'],
  },
  {
    category: 'Database',
    icon: <Database className="w-5 h-5" />,
    items: ['MySQL', 'MongoDB','plsql'],
  },
  {
    category: 'Operating Systems',
    icon: <Monitor className="w-5 h-5" />,
    items: ['Windows'],
  },
  {
    category: 'Web Designing',
    icon: <Globe className="w-5 h-5" />,
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'React','node','express'],
  },
    {
    category: 'Technology',
    icon: <Globe className="w-5 h-5" />,
    items: ['Git & GitHub','oracle', 'Supabase','Vercel'],
  },
];

const education = [
  {
    degree: '10th Board',
    year: '2022',
    institute: 'Sheth B.M. High School, Patan',
    board: 'Gujarat State Secondary Education Board',
    score: '82.33%',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    degree: '12th Board',
    year: '2024',
    institute: 'Shree K.V. Patel High School, Patan',
    board: 'Gujarat State Secondary Education Board',
    score: '89%',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    degree: 'B.Tech. (C.E.)',
    year: '2024 — 2026',
    institute: 'Chandubhai S. Patel Institute of Technology, Changa',
    board: 'Charotar University',
    score: '7.69 CGPA (Up to Sem 4)',
    icon: <GraduationCap className="w-5 h-5" />,
  },
];

interface Project {
  title: string;
  technologies: string[];
  description: string;
  role?: string;
  icon: React.ReactNode;
  link?: string;
}

const projects: Project[] = [
  {
    title: 'Smart-Ration-Seva',
    // semester: 'B.Tech Sem 3',
    technologies: ['React', 'Node.js', 'Express', 'PlSQL'],
    description:
      'Smart Ration Seva is an academic software engineering prototype developed for demonstration and evaluation. All citizen records, Fair Price Shop accounts, monthly quotas, and stock ledger transactions are fictional sample data. The portal is not connected to live government systems, DigiLocker, Aadhaar e-KYC, e-POS, or real SMS gateways.',
    link: 'https://github.com/joshimanthan123/smart-ration-seva',
    icon: <Layers className="w-6 h-6" />,
  },
  {
    title: 'SolveX',
    // semester: 'B.Tech Sem 3',
    technologies:  ['React', 'Node.js', 'Express', 'PlSQL','ML Model'],
    description:
      'An end-to-end NLP and Machine Learning system that automatically detects, classifies, prioritizes, and routes customer product complaints. Powered by a 21-class LightGBM model with confidence-based rejection trained on the Amazon Reviews (Electronics) dataset, reaching 92.62% holdout accuracy and 98.52% overall accuracy.',
    link: 'https://github.com/Shivam-Prajapati-11/SolveX',
    icon: <Calendar className="w-6 h-6" />,
  },
  {
    title: 'TripNexus',
    // semester: 'B.Tech Sem 4',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    description:
      'A full-stack travel booking platform enabling users to search, compare, and book flights, hotels, and travel packages. Implemented complete CRUD functionality for managing bookings, user profiles, and listings. Integrated dynamic UI with responsive design, ensuring seamless user experience across devices.',
    link: 'https://tripnexus-1xcr.onrender.com/',
    icon: <Globe className="w-6 h-6" />,
    
  },
];

const achievements = [
  {
    title: 'Algorithm Design: Mastering Computational Problem Solving',
    type: 'Certified Course',
    provider: 'Coursera',
    icon: <FileCheck className="w-5 h-5" />,
  },
  {
    title: 'Building Web Applications in PHP',
    type: 'Certified Course',
    provider: 'Coursera',
    icon: <FileCheck className="w-5 h-5" />,
  },
  {
    title: 'Data Analysis with Python',
    type: 'Certified Course',
    provider: 'Coursera',
    icon: <FileCheck className="w-5 h-5" />,
  },
  {
    title: 'Develop Generative AI Applications',
    type: 'Workshop',
    provider: 'Be10X',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    title: 'Markup Mania',
    type: 'Hackathon',
    provider: '',
    icon: <Trophy className="w-5 h-5" />,
  },
];

const personalSkills = [
  {
    title: 'Problem-Solving Ability',
    description: 'Capable of analyzing issues and finding efficient solutions',
    icon: <Puzzle className="w-5 h-5" />,
  },
  {
    title: 'Quick Learner',
    description: 'Able to grasp new technologies and concepts rapidly',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    title: 'Team Collaboration',
    description: 'Work effectively in team environments and group projects',
    icon: <Users className="w-5 h-5" />,
  },
  {
    title: 'Time Management',
    description: 'Able to prioritize tasks and meet deadlines',
    icon: <Clock className="w-5 h-5" />,
  },
];

// Typing cursor effect hook
function useTypingEffect(text: string, speed: number = 100) {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayText(text.slice(0, i));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    const blink = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(blink);
  }, []);

  return { displayText, showCursor, done };
}

const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: string;
}> = ({ children, className = '', delay = '0ms' }) => {
  const [position, setPosition] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setPosition((prev) => ({ ...prev, opacity: 0 }));
  }, []);

  return (
    <div
      className={`relative overflow-hidden opacity-0 intersect:opacity-100 transition duration-700 ${className}`}
      style={{ transitionDelay: delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: position.opacity,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, hsla(180, 100%, 50%, 0.12), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
};

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { displayText: typedSubtitle, showCursor } = useTypingEffect(
    'FULL STACK WEB DEVELOPER',
    80
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => item.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden font-montserrat">
      <StarfieldBackground />

      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-xl border-b border-border/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => scrollTo('#home')}
              className="text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <img
                src={logoImg}
                alt="Prince logo"
                className="w-7 h-7 rounded-full object-contain"
              />
              <span className="text-foreground">Prince</span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className={`relative text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                    activeSection === item.href.slice(1)
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                  {activeSection === item.href.slice(1) && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-primary" />
                  )}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground hover:bg-secondary/50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/40">
            <nav className="flex flex-col px-4 py-3 gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className={`px-3 py-2 text-sm font-medium tracking-wide uppercase rounded text-left transition-all duration-200 ${
                    activeSection === item.href.slice(1)
                      ? 'text-foreground bg-secondary/50'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-16 px-4 md:px-6 relative"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="opacity-0 intersect:opacity-100 transition duration-1000">
            {/* Status Badge */}
            {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-primary/30 bg-primary/5 text-xs font-mono tracking-wider mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-muted-foreground">System Status:</span>
              <span className="text-primary font-bold">Online</span>
            </div> */}

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 text-balance">
              <span className="text-foreground">HI, I&apos;M </span>
              <span className="text-foreground">PRINCE</span>
            </h1>

            {/* Typing Subtitle */}
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-wide mb-8">
              <span
                className="bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #06b6d4, #a78bfa, #f472b6)',
                }}
              >
                {typedSubtitle}
              </span>
              <span
                className={`inline-block w-[3px] h-8 md:h-10 ml-1 bg-primary align-middle ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-75`}
              />
            </div>

            <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-10 text-pretty">
              Building intelligent systems and immersive digital experiences. With a strong
              technical skill-set and attention to detail, I create digital magic.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button
                variant="outline"
                onClick={() => scrollTo('#projects')}
                className="relative border-2 border-primary text-primary hover:bg-primary/10 font-semibold px-8 py-6 text-sm tracking-widest uppercase rounded transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
              >
                View Projects
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollTo('#contact')}
                className="border-2 border-border text-muted-foreground hover:text-foreground hover:border-foreground/50 font-semibold px-8 py-6 text-sm tracking-widest uppercase rounded transition-all duration-300"
              >
                Get in Touch
              </Button>
            </div>

            {/* Contact Row */}
            <div className="flex flex-col sm:flex-row items-start gap-6 mt-12 text-sm">
              <a
                href="mailto:patelprince23906@gmail.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Mail className="w-4 h-4 group-hover:text-primary" />
                patelprince23906@gmail.com
              </a>
              <a
                href="tel:+919726472828"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Phone className="w-4 h-4 group-hover:text-primary" />
                +91 97264 72828
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 px-4 md:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
            <div className="opacity-0 intersect:opacity-100 transition duration-1000">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/20 bg-primary/5 text-xs font-mono tracking-wider text-primary uppercase mb-4">
                <User className="w-3.5 h-3.5" />
                About Me
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-6 text-balance uppercase">
                Personal Profile
              </h2>
              <div className="space-y-5 text-muted-foreground leading-relaxed text-pretty">
                <p className="text-base">
                  I am a passionate Full Stack Web Developer with a strong foundation in both
                  frontend and backend technologies. Currently pursuing my B.Tech in Computer
                  Engineering at Charotar University, I have developed a keen interest in creating
                  efficient, scalable, and user-friendly web applications.
                </p>
                <p className="text-base">
                  My journey in web development has equipped me with hands-on experience in building
                  dynamic platforms — from blog management systems to event platforms and travel
                  booking applications. I thrive in collaborative environments and am always eager
                  to learn new technologies.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Nationality', value: 'Indian', icon: <Globe className="w-4 h-4" /> },
                  { label: 'Gender', value: 'Male', icon: <User className="w-4 h-4" /> },
                  {
                    label: 'Date of Birth',
                    value: '23 September 2006',
                    icon: <Calendar className="w-4 h-4" />,
                  },
                  {
                    label: 'Languages',
                    value: 'Gujarati, Hindi, English',
                    icon: <Globe className="w-4 h-4" />,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 p-3 rounded border border-border/40 bg-card/60 backdrop-blur-sm"
                  >
                    <span className="p-2 rounded bg-secondary text-primary">{item.icon}</span>
                    <div>
                      <span className="text-xs text-muted-foreground block">{item.label}</span>
                      <span className="text-sm font-medium text-foreground">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 p-4 rounded border border-border/40 bg-card/60 backdrop-blur-sm text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span>
                  156, Prathna Vihar Society, Ambaji Neliyu, Santiniketan School pase, Patan,
                  Gujarat 384265
                </span>
              </div>
            </div>

            <div className="opacity-0 intersect:opacity-100 transition duration-1000 delay-150">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/20 bg-primary/5 text-xs font-mono tracking-wider text-primary uppercase mb-4">
                <Zap className="w-3.5 h-3.5" />
                Soft Skills
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6 uppercase tracking-tight">
                Personal Skills
              </h3>
              <div className="space-y-4">
                {personalSkills.map((skill, index) => (
                  <SpotlightCard key={skill.title} delay={`${index * 100}ms`}>
                    <Card className="border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 hover:-translate-y-0.5">
                      <CardContent className="p-5 flex items-start gap-4">
                        <div className="p-3 bg-secondary rounded-lg text-primary shadow-sm shrink-0">
                          {skill.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground text-sm uppercase tracking-wide">
                            {skill.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1 text-pretty">
                            {skill.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 md:py-32 px-4 md:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20 opacity-0 intersect:opacity-100 transition duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/20 bg-primary/5 text-xs font-mono tracking-wider text-primary uppercase mb-4">
              <Code className="w-3.5 h-3.5" />
              Expertise
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground text-balance uppercase">
              Technical Skills
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-pretty">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {skills.map((skill, index) => (
              <SpotlightCard
                key={skill.category}
                delay={`${index * 100}ms`}
                className="h-full"
              >
                <Card className="border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 hover:-translate-y-1 h-full">
                  <CardContent className="p-6">
                    <div className="p-3 bg-secondary rounded-xl w-fit mb-5 text-primary shadow-sm">
                      {skill.icon}
                    </div>
                    <h3 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wide">
                      {skill.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 text-xs font-medium bg-secondary/80 text-foreground rounded border border-border/30 hover:border-primary/30 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 md:py-32 px-4 md:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20 opacity-0 intersect:opacity-100 transition duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/20 bg-primary/5 text-xs font-mono tracking-wider text-primary uppercase mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              Academic Background
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground text-balance uppercase">
              Education
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-pretty">
              My academic journey and qualifications
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent hidden md:block" />

            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={edu.degree} className="relative md:pl-16">
                  <div className="absolute left-4 md:left-6 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block shadow-[0_0_8px_rgba(6,182,212,0.5)]" />

                  <SpotlightCard delay={`${index * 150}ms`}>
                    <Card className="border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 hover:-translate-y-0.5">
                      <CardContent className="p-6 md:p-8">
                        <div className="flex flex-col md:flex-row md:items-start gap-5">
                          <div className="p-3.5 bg-secondary rounded-xl text-primary shadow-sm shrink-0 w-fit">
                            {edu.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                              <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono bg-secondary/80 text-primary rounded border border-primary/20 w-fit">
                                <Calendar className="w-3 h-3" />
                                {edu.year}
                              </span>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <School className="w-4 h-4 shrink-0 text-primary/60" />
                                <span>{edu.institute}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Award className="w-4 h-4 shrink-0 text-primary/60" />
                                <span>{edu.board}</span>
                              </div>
                            </div>
                          </div>
                          <div className="shrink-0">
                            <span className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold bg-primary text-primary-foreground rounded shadow-[0_0_12px_rgba(6,182,212,0.3)]">
                              <Hash className="w-4 h-4" />
                              {edu.score}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 px-4 md:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20 opacity-0 intersect:opacity-100 transition duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/20 bg-primary/5 text-xs font-mono tracking-wider text-primary uppercase mb-4">
              <Briefcase className="w-3.5 h-3.5" />
              Portfolio
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground text-balance uppercase">
              Projects
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-pretty">
              Real-world applications I have designed and built
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <SpotlightCard
                key={project.title}
                delay={`${index * 150}ms`}
                className="h-full"
              >
                <Card className="border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-[0_0_24px_rgba(6,182,212,0.12)] transition-all duration-300 hover:-translate-y-1.5 h-full flex flex-col overflow-hidden group">
                  <CardContent className="p-6 md:p-7 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 bg-secondary rounded-xl text-primary shadow-sm group-hover:shadow-[0_0_12px_rgba(6,182,212,0.2)] transition-shadow">
                        {project.icon}
                      </div>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title}`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded border border-primary/30 transition-colors"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {/* <span className="text-xs font-mono text-primary bg-secondary/60 px-3 py-1 rounded border border-primary/20">
                        {project.semester}
                      </span> */}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1 text-pretty">
                      {project.description}
                    </p>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-mono bg-secondary/60 text-muted-foreground rounded border border-border/30 hover:border-primary/30 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground pt-3 border-t border-border/30">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span><button onClick={() => project.link && window.open(project.link, 'https://tripnexus-1xcr.onrender.com/')}>{project.link}</button></span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-24 md:py-32 px-4 md:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20 opacity-0 intersect:opacity-100 transition duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/20 bg-primary/5 text-xs font-mono tracking-wider text-primary uppercase mb-4">
              <Trophy className="w-3.5 h-3.5" />
              Certifications & Recognition
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground text-balance uppercase">
              Achievements
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-pretty">
              Courses, workshops, and competitions I have completed
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievements.map((achievement, index) => (
              <SpotlightCard key={achievement.title} delay={`${index * 100}ms`}>
                <Card className="border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 hover:-translate-y-0.5 h-full">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="p-2.5 bg-secondary rounded-lg text-primary shadow-sm shrink-0">
                      {achievement.icon}
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-mono text-primary uppercase tracking-wider">
                        {achievement.type}
                      </span>
                      <h4 className="text-sm font-semibold text-foreground mt-1 text-pretty">
                        {achievement.title}
                      </h4>
                      {achievement.provider && (
                        <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          {achievement.provider}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 px-4 md:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20 opacity-0 intersect:opacity-100 transition duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-primary/20 bg-primary/5 text-xs font-mono tracking-wider text-primary uppercase mb-4">
              <Mail className="w-3.5 h-3.5" />
              Let&apos;s Connect
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground text-balance uppercase">
              Contact
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-pretty">
              I am always open to discussing new projects, creative ideas, or opportunities to be
              part of your vision.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                label: 'Email',
                value: 'patelprince23906@gmail.com',
                href: 'mailto:patelprince23906@gmail.com',
                icon: <Mail className="w-5 h-5" />,
              },
              {
                label: 'Phone',
                value: '+91 97264 72828',
                href: 'tel:+919726472828',
                icon: <PhoneCall className="w-5 h-5" />,
              },
              {
                label: 'Location',
                value: 'Patan, Gujarat, India',
                href: '#',
                icon: <MapPin className="w-5 h-5" />,
              },
            ].map((contact, index) => (
              <a
                key={contact.label}
                href={contact.href}
                className="group opacity-0 intersect:opacity-100 transition duration-700"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="border-border/40 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 hover:-translate-y-1 h-full text-center group-hover:bg-card/80">
                  <CardContent className="p-6 md:p-8">
                    <div className="p-4 bg-secondary rounded-2xl text-primary mx-auto w-fit mb-5 shadow-sm group-hover:shadow-[0_0_16px_rgba(6,182,212,0.25)] group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {contact.icon}
                    </div>
                    <h4 className="text-sm font-bold text-foreground mb-1 uppercase tracking-wide">
                      {contact.label}
                    </h4>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {contact.value}
                    </p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 md:px-6 border-t border-border/30 bg-background/50 backdrop-blur-sm relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-4 h-4 text-primary"><image href="/image.png"></image></span>
            <span className="text-sm font-bold text-foreground tracking-wide">PRINCE</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Prince Patel. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/50 mt-1 font-mono">
            Built with passion and attention to detail.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
