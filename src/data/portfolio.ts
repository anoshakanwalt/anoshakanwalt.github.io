import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Database,
  Layers,
  Wrench,
  Globe,
  Terminal,
  Cloud,
  Users,
  Award,
  Cpu,
} from 'lucide-react';

export const profile = {
  name: 'Anosha Kanwal',
  monogram: 'AK',
  photo: '/profile.jpeg',
  role: 'Third-year Computer Science Student',
  university: 'Effat University',
  location: 'Jeddah, Saudi Arabia',
  tagline: 'Building beyond the classroom.',
  heroSubtitle:
    'Computer Science student building real projects across mobile apps, full-stack web development, data, and intelligent systems.',
  about:
    'I am a third-year Computer Science student at Effat University with hands-on experience building and shipping projects end-to-end. I enjoy moving from a problem and an interface to a working product, whether that means a React Native app, a full-stack planner, a data explorer, or an AI-driven system. I am comfortable collaborating through Git, documenting my work, and learning new stacks quickly as I grow toward software engineering.',
  contact: {
    email: 'anoshakanwal1812@gmail.com',
    github: 'https://github.com/anoshakanwalt',
    linkedin: 'https://linkedin.com/in/anosha-kanwal',
  },
};

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'planned';
}

export const timeline: TimelineEntry[] = [
  {
    year: '2024',
    title: 'Began Computer Science at Effat University',
    description:
      'Started a Bachelor of Computer Science in Jeddah, building a foundation across programming, data, statistics, and design.',
    status: 'completed',
  },
  {
    year: '2025',
    title: 'Started shipping real projects',
    description:
      'Built Little Lemon with React Native, TypeScript, and Expo, then developed TripWise as a full-stack travel itinerary planner.',
    status: 'completed',
  },
  {
    year: '2025–2026',
    title: 'Explored mobile development and data',
    description:
      'Built and reworked EarthPulse, a cross-platform climate and development data explorer maintained as a public repository.',
    status: 'completed',
  },
  {
    year: 'Fall 2026',
    title: 'Building three course projects in parallel',
    description:
      'Currently developing an AI-assisted car repair platform with trust verification, a multi-agent rainwater management simulation for urban flood response, and a cross-mission exoplanet size prediction model (Kepler to TESS).',
    status: 'current',
  },
];

export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface ProjectCaseStudy {
  heading: string;
  body: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  sourceUrl: string;
  accent: 'lavender' | 'sky' | 'emerald' | 'amber' | 'rose' | 'cyan';
  caseStudy: ProjectCaseStudy[];
}

export const projects: Project[] = [
  {
    id: 'earthpulse',
    title: 'EarthPulse',
    tagline: 'Climate & Development Data Explorer',
    description:
      'A cross-platform app exploring global climate and development trends through a 2000–2023 year slider, heat and rainfall extremes, World Bank country trends, and a compare-two-years card.',
    status: 'completed',
    technologies: ['React Native', 'Expo', 'World Bank data'],
    sourceUrl: 'https://github.com/anoshakanwalt/EarthPulse',
    accent: 'lavender',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'EarthPulse turns climate and development data into an explorable mobile experience. The interface brings together a year slider, country trends, environmental extremes, and side-by-side comparison.',
      },
      {
        heading: 'What I built',
        body: 'I built and reworked the app into a v2 that runs cleanly in Expo Go, then maintained it as a public, documented GitHub repository.',
      },
    ],
  },
  {
    id: 'little-lemon',
    title: 'Little Lemon',
    tagline: 'React Native Mobile App',
    description:
      'A cross-platform restaurant app built as a certificate capstone, with mobile UI screens, navigation, and component state implemented in React Native, TypeScript, and Expo.',
    status: 'completed',
    technologies: ['React Native', 'TypeScript', 'Expo'],
    sourceUrl: 'https://github.com/anoshakanwalt/LittleLemon',
    accent: 'sky',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'Little Lemon is a mobile restaurant experience focused on the core patterns needed for a polished cross-platform app.',
      },
      {
        heading: 'What I built',
        body: 'I implemented the interface screens, navigation flow, and component state while working with React Native, TypeScript, and Expo.',
      },
    ],
  },
  {
    id: 'tripwise',
    title: 'TripWise',
    tagline: 'Full-Stack Travel Itinerary Planner',
    description:
      'A full-stack travel itinerary planner built from interface to working application, with authentication and data management included.',
    status: 'completed',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    sourceUrl: '',
    accent: 'emerald',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'TripWise helps users organize travel plans through a complete web application rather than a standalone interface.',
      },
      {
        heading: 'What I built',
        body: 'I worked across the UI and backend to deliver authentication and data management in a working, secure application.',
      },
    ],
  },
  {
    id: 'car-repair-assistant',
    title: 'AI Car Repair Assistant with Verified Outcomes',
    tagline: 'Trust-Verified Car Repair Platform',
    description:
      'A trust-verification platform for car repairs, built for a Software Engineering course with a team of 3. AI triage assesses urgency and routes drivers to matched workshops, quotes require approval for any extra work, and a 7-day post-repair check with dispute handling closes the loop between quote, bill, and outcome.',
    status: 'in-progress',
    technologies: ['AI triage', 'React (planned)', 'FastAPI (planned)', 'PostgreSQL/PostGIS (planned)'],
    sourceUrl: 'https://github.com/anoshakanwalt/SWE-Project',
    accent: 'rose',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'Existing car-repair apps stop at matching a driver to a workshop — nothing connects the quote to the final bill or to whether the car was actually fixed. This project adds a trust-verification layer covering the whole repair: AI triage with safety flags, workshops ranked by verified record, approval-gated quotes, and a post-repair check with dispute handling. Self-checking AI tracks its own accuracy per specialty and routes uncertain cases to general inspection.',
      },
      {
        heading: 'Current stage',
        body: 'A working prototype with driver, workshop, and admin views has been built (HTML, CSS, JavaScript, using Claude for triage), alongside an SRS, UML and C4 diagrams, and a demo video and poster. The planned full system uses React, FastAPI, PostgreSQL with PostGIS, and Google Maps.',
      },
    ],
  },
  {
    id: 'exoplanet-transfer',
    title: 'Cross-Mission Exoplanet Size Prediction',
    tagline: 'Do Planet-Size Models Transfer from Kepler to TESS?',
    description:
      'A data science project testing whether a regression model trained on NASA’s Kepler exoplanet data can predict planet sizes found by the newer TESS mission, and diagnosing why the prediction gap appears. Built with a team of 4 for a Data Science course.',
    status: 'in-progress',
    technologies: ['Python', 'scikit-learn', 'Pandas', 'Random Forest', 'Linear Regression'],
    sourceUrl: '',
    accent: 'cyan',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'Planet surveys like Kepler and TESS watch different stars with different detection limits, so a model trained on one mission’s planets can struggle to generalize to the other. Using a 2026 NASA Exoplanet Archive catalog of over 4,700 confirmed planets, this project trains linear regression and random forest models on Kepler planets, then tests how much accuracy drops when applied to held-out TESS planets.',
      },
      {
        heading: 'Current stage',
        body: 'An early untuned check already shows a clear transfer gap: a random forest scored an R² of 0.37 on held-out Kepler planets but −1.16 on TESS, underestimating TESS planet sizes roughly threefold. Next steps are tuning the Kepler model, measuring the transfer gap with bootstrapped uncertainty, and using feature importance and partial dependence plots to explain and attempt to close the gap.',
      },
    ],
  },
  {
    id: 'rainwater-management',
    title: 'Intelligent Multi-Agent Rainwater Management',
    tagline: 'Urban Flood Mitigation',
    description:
      'An Artificial Intelligence course project in progress: a multi-agent simulation that coordinates urban flood-response decisions from rainfall intensity, storage capacity, and route availability.',
    status: 'in-progress',
    technologies: ['Artificial Intelligence', 'Multi-agent systems', 'Simulation'],
    sourceUrl: '',
    accent: 'amber',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'The project explores how multiple agents can coordinate responses to changing urban flood conditions using real-time environmental and infrastructure inputs.',
      },
      {
        heading: 'Current stage',
        body: 'The system is currently being designed as part of an Artificial Intelligence course at Effat University. Implementation details will be added as the project develops.',
      },
    ],
  },
];

export interface SkillCategory {
  label: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: 'Programming',
    icon: Code2,
    skills: ['JavaScript', 'TypeScript', 'Python', 'PHP'],
  },
  {
    label: 'Web & Mobile',
    icon: Globe,
    skills: ['React', 'React Native', 'Expo', 'HTML/CSS'],
  },
  {
    label: 'Data & Databases',
    icon: Database,
    skills: ['MySQL', 'Pandas', 'Seaborn'],
  },
  {
    label: 'Tools & Practice',
    icon: Wrench,
    skills: ['Git/GitHub', 'UX/UI design fundamentals', 'Documentation', 'Git-based collaboration'],
  },
  {
    label: 'AI & Systems Design',
    icon: Cpu,
    skills: ['AI/ML concepts', 'Confidence-scoring logic', 'Multi-agent systems', 'Workflow design'],
  },
];

export interface FocusItem {
  title: string;
  detail: string;
  icon: LucideIcon;
}

export const currentFocus: FocusItem[] = [
  {
    title: 'Coursework',
    detail: 'Data Science, Statistics for Computing, Introductory Statistics, and UX/UI Design at Effat University.',
    icon: Layers,
  },
  {
    title: 'Current projects',
    detail: 'Three in parallel: an AI-assisted car repair platform with trust verification, a multi-agent rainwater management simulation for urban flood mitigation, and a cross-mission exoplanet size prediction model (Kepler to TESS).',
    icon: Terminal,
  },
  {
    title: 'Technical direction',
    detail: 'Growing through end-to-end product work across mobile interfaces, full-stack web apps, data, and intelligent systems.',
    icon: Cloud,
  },
];

export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Computer Society Core Member',
    organization: 'IEEE Computer Society',
    period: 'Oct 2025 — Present',
    description: 'Contributing as a core member of the university computer society.',
  },
  {
    role: 'Freelance Writer',
    organization: 'Litlight Publication',
    period: 'Aug 2022 — Aug 2024',
    description: 'Co-authored a published literary anthology.',
  },
  {
    role: 'Freelance Writer',
    organization: 'The Black Inks Publications',
    period: 'Sep 2022',
    description: 'Co-authored a published literary anthology.',
  },
];

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export const certifications: Certification[] = [
  { name: 'Introduction to DevOps', issuer: 'IBM / Coursera', date: 'Nov 2026' },
  { name: 'Meta React Native', issuer: 'Meta', date: 'Aug 2025' },
  { name: 'Python Data Structures', issuer: 'University of Michigan', date: 'Dec 2024' },
  { name: 'Programming for Everybody (Getting Started with Python)', issuer: 'University of Michigan', date: 'Dec 2024' },
];

export const languages = ['English — native/bilingual', 'Urdu — native/bilingual'];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const _icons = { Users, Award };
