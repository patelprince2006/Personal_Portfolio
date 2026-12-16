export interface SkillCategory {
  id: string;
  category: string;
  shortLabel: string;
  description: string;
  accent: 'cyan' | 'purple' | 'blue';
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  technologies: string[];
  description: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewVariant: 'ration' | 'solvex' | 'quickbite' | 'tripnexus';
  featured?: boolean;
}

export interface InternshipItem {
  role: string;
  company: string;
  period: string;
  duration: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  year: string;
  institute: string;
  board: string;
  score: string;
}

export interface AchievementItem {
  title: string;
  type: 'Certified Course' | 'Workshop' | 'Hackathon';
  provider: string;
}

export interface PersonalSkillItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  accent: 'cyan' | 'purple' | 'blue';
}

export const profileData = {
  fullName: 'Patel Prince Sanjaykumar',
  shortName: 'Prince',
  role: 'FULL STACK WEB DEVELOPER',
  heroDescription:
    'Building intelligent systems and immersive digital experiences. With a strong technical skill-set and attention to detail, I create digital magic.',
  email: 'patelprince23906@gmail.com',
  phone: '+91 97264 72828',
  phoneHref: 'tel:+919726472828',
  locationShort: 'Patan, Gujarat, India',
  address:
    '156, Prathna Vihar Society, Ambaji Neliyu, Santiniketan School pase, Patan, Gujarat 384265',
  linkedin: 'https://www.linkedin.com/in/prince-patel-05786531a/',
  github: 'https://github.com/patelprince2006',
  resumeUrl: '/Resume.pdf',
  bioParagraphs: [
    'I am a passionate Full Stack Web Developer with a strong foundation in both frontend and backend technologies. Currently pursuing my B.Tech in Computer Engineering at Charotar University, I have developed a keen interest in creating efficient, scalable, and user-friendly web applications.',
    'My journey in web development has equipped me with hands-on experience in building dynamic platforms — from blog management systems to event platforms and travel booking applications. I thrive in collaborative environments and am always eager to learn new technologies.',
  ],
  personalDetails: [
    { label: 'Nationality', value: 'Indian' },
    { label: 'Gender', value: 'Male' },
    { label: 'Date of Birth', value: '23 September 2006' },
    { label: 'Languages', value: 'Gujarati, Hindi, English' },
  ],
};

export const personalSkills: PersonalSkillItem[] = [
  {
    title: 'Problem-Solving Ability',
    description: 'Capable of analyzing issues and finding efficient solutions',
  },
  {
    title: 'Quick Learner',
    description: 'Able to grasp new technologies and concepts rapidly',
  },
  {
    title: 'Team Collaboration',
    description: 'Work effectively in team environments and group projects',
  },
  {
    title: 'Time Management',
    description: 'Able to prioritize tasks and meet deadlines',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    category: 'Frontend Development',
    shortLabel: 'Frontend',
    description: 'Building responsive, accessible, and interactive user interfaces.',
    accent: 'cyan',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    shortLabel: 'Backend',
    description: 'Designing scalable server-side APIs and application logic.',
    accent: 'purple',
    items: ['Node.js', 'Express', 'PHP'],
  },
  {
    id: 'database',
    category: 'Database',
    shortLabel: 'Database',
    description: 'Structuring relational and NoSQL data models for performance.',
    accent: 'blue',
    items: ['MySQL', 'MongoDB', 'PL/SQL', 'Oracle'],
  },
  {
    id: 'languages',
    category: 'Programming Languages',
    shortLabel: 'Languages',
    description: 'Core computer science foundations and problem-solving languages.',
    accent: 'cyan',
    items: ['C', 'C++', 'Java', 'Python'],
  },
  {
    id: 'tools',
    category: 'Tools & Technologies',
    shortLabel: 'Tools & Cloud',
    description: 'Version control, cloud platforms, deployment, and operating systems.',
    accent: 'purple',
    items: ['Git & GitHub', 'Supabase', 'Vercel', 'Windows'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'smart-ration-seva',
    title: 'Smart-Ration-Seva',
    subtitle: 'Public Distribution Prototype',
    category: 'Full Stack Engineering',
    technologies: ['React', 'Node.js', 'Express', 'PL/SQL'],
    description:
      'Smart Ration Seva is an academic software engineering prototype developed for demonstration and evaluation. All citizen records, Fair Price Shop accounts, monthly quotas, and stock ledger transactions are fictional sample data. The portal is not connected to live government systems, DigiLocker, Aadhaar e-KYC, e-POS, or real SMS gateways.',
    highlights: [
      'Citizen records & Fair Price Shop account workflows',
      'Monthly quota allocation & stock ledger tracking',
      'React frontend paired with Node.js, Express, and PL/SQL backend',
    ],
    githubUrl: 'https://github.com/joshimanthan123/smart-ration-seva',
    previewVariant: 'ration',
    featured: true,
  },
  {
    id: 'solvex',
    title: 'SolveX',
    subtitle: 'AI Complaint Intelligence',
    category: 'Full Stack + ML',
    technologies: ['React', 'Node.js', 'Express', 'PL/SQL', 'ML Model'],
    description:
      'An end-to-end NLP and Machine Learning system that automatically detects, classifies, prioritizes, and routes customer product complaints. Powered by a 21-class LightGBM model with confidence-based rejection trained on the Amazon Reviews (Electronics) dataset, reaching 92.62% holdout accuracy and 98.52% overall accuracy.',
    highlights: [
      '21-class LightGBM NLP classifier with confidence-based rejection',
      '92.62% holdout accuracy and 98.52% overall accuracy on Amazon Reviews',
      'Automated prioritization and routing integrated with full-stack dashboard',
    ],
    githubUrl: 'https://github.com/Shivam-Prajapati-11/SolveX',
    previewVariant: 'solvex',
    featured: true,
  },
  {
    id: 'tripnexus',
    title: 'TripNexus',
    subtitle: 'Travel Booking Platform',
    category: 'Full Stack Web App',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    description:
      'A full-stack travel booking platform enabling users to search, compare, and book flights, hotels, and travel packages. Implemented complete CRUD functionality for managing bookings, user profiles, and listings. Integrated dynamic UI with responsive design, ensuring seamless user experience across devices.',
    highlights: [
      'Search, compare, and book flights, hotels, and travel packages',
      'Complete CRUD workflows for bookings, user profiles, and listings',
      'Responsive dynamic UI deployed live on Render',
    ],
    liveUrl: 'https://tripnexus-1xcr.onrender.com/',
    previewVariant: 'tripnexus',
    featured: true,
  },
  {
    id: 'quickbite',
    title: 'QuickBite · Food Delivery',
    subtitle: 'MERN Food Ordering App',
    category: 'MERN Stack',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    description:
      'Designed, Developed and Tested. Full-stack food delivery platform with restaurant and menu browsing, cart management, order placement, responsive user interface, RESTful APIs and MongoDB-based data management.',
    highlights: [
      'Restaurant & menu browsing with interactive cart management',
      'End-to-end order placement and responsive user interface',
      'RESTful APIs backed by MongoDB data management',
    ],
    previewVariant: 'quickbite',
  },
];

export const internships: InternshipItem[] = [
  {
    role: 'Frontend Developer Intern',
    company: 'Alfido Tech',
    period: '11 May 2026 – 24 June 2026',
    duration: '45 Days',
    points: [
      'Completed a 45-day internship as a Frontend Developer.',
      'Gained practical exposure to frontend web development using HTML, CSS and JavaScript.',
      'Worked on responsive, user-friendly web interface development and strengthened practical development skills.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech. (C.E.)',
    year: '2024 — 2026',
    institute: 'Chandubhai S. Patel Institute of Technology, Changa',
    board: 'Charotar University',
    score: '7.69 CGPA (Up to Sem 4)',
  },
  {
    degree: '12th Board',
    year: '2024',
    institute: 'Shree K.V. Patel High School, Patan',
    board: 'Gujarat State Secondary Education Board',
    score: '89%',
  },
  {
    degree: '10th Board',
    year: '2022',
    institute: 'Sheth B.M. High School, Patan',
    board: 'Gujarat State Secondary Education Board',
    score: '82.33%',
  },
];

export const achievements: AchievementItem[] = [
  {
    title: 'Algorithm Design: Mastering Computational Problem Solving',
    type: 'Certified Course',
    provider: 'Coursera',
  },
  {
    title: 'Building Web Applications in PHP',
    type: 'Certified Course',
    provider: 'Coursera',
  },
  {
    title: 'Data Analysis with Python',
    type: 'Certified Course',
    provider: 'Coursera',
  },
  {
    title: 'Develop Generative AI Applications',
    type: 'Workshop',
    provider: 'Be10X',
  },
  {
    title: 'Markup Mania',
    type: 'Hackathon',
    provider: 'Competition',
  },
];

export const services: ServiceItem[] = [
  {
    id: 'fullstack',
    title: 'Full Stack Web Development',
    description:
      'End-to-end web application development combining responsive interfaces with reliable server architecture and databases.',
    technologies: ['React', 'Node.js', 'Express', 'PHP'],
    accent: 'cyan',
  },
  {
    id: 'react-ui',
    title: 'React & Responsive UI Implementation',
    description:
      'Modern component-driven frontends engineered for speed, accessibility, and seamless cross-device responsiveness.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
    accent: 'purple',
  },
  {
    id: 'backend-api',
    title: 'Backend & REST API Development',
    description:
      'Structured RESTful APIs, CRUD workflows, and clean business logic tailored for scalable web platforms.',
    technologies: ['Node.js', 'Express', 'PHP', 'Vercel'],
    accent: 'blue',
  },
  {
    id: 'database-design',
    title: 'Database Design & Management',
    description:
      'Efficient relational and document schemas, queries, and data integrity across SQL and NoSQL engines.',
    technologies: ['MySQL', 'MongoDB', 'PL/SQL', 'Oracle'],
    accent: 'cyan',
  },
];
