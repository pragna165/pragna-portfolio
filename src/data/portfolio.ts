export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  location?: string;
  status: string;
  details: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  skills: string[];
}

export type ProjectCategory = 'all' | 'systems' | 'web';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: Exclude<ProjectCategory, 'all'>;
  image: string;
  githubProfileUrl: string;
  repoPlaceholderNote: string;
  demoPlaceholderNote: string;
}

export const PROFILE = {
  name: 'Pragna Onteddu',
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  college: 'REVA University',
  academicLevel: '2nd Year / 3rd Semester',
  heroImage: '/src/assets/images/hero_aiml_workspace_1796383649333.jpg',
  heroSummary:
    'Second-year undergraduate student at REVA University building foundational software systems, web applications, and practical developer tools.',
  aboutParagraphs: [
    'I am a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, currently in my 2nd year (3rd semester).',
    'My academic focus centers on building strong programming fundamentals in C and Python alongside database management and modern frontend web development. I enjoy translating core computer science concepts into structured, practical projects—from menu-driven command-line utilities to full-featured web applications.',
    'As I continue through my undergraduate studies, I am focused on deepening my problem-solving skills, writing clean and maintainable code, and preparing for software engineering and AI/ML opportunities.',
  ],
  links: {
    github: 'https://github.com/pragna165',
    linkedin: 'https://www.linkedin.com/in/onteddu-pragna-273b85383',
  },
  contactPlaceholders: {
    emailLabel: 'Email Placeholder',
    emailValue: 'your.email@example.com (Placeholder — not yet provided)',
    phoneLabel: 'Phone Placeholder',
    phoneValue: '+91 XXXXX XXXXX (Placeholder — not yet provided)',
    locationLabel: 'Location Placeholder',
    locationValue: 'Campus / City (Placeholder — add preferred location)',
  },
  resumeConfig: {
    isAvailable: false,
    statusLabel: 'Resume PDF placeholder — file not yet uploaded',
    placeholderTitle: 'Resume File Placeholder',
    placeholderDescription:
      'A resume PDF has not been attached to this portfolio yet. No generated or sample resume is used in its place.',
    setupInstructions:
      'To enable viewing and downloading, place your PDF file inside the public/ directory (for example, public/Pragna_Onteddu_Resume.pdf) and update RESUME_CONFIG in src/data/portfolio.ts.',
  },
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'reva-university',
    institution: 'REVA University',
    program: 'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    status: '2nd Year · 3rd Semester (Current)',
    details:
      'Pursuing undergraduate coursework in programming fundamentals, data structures, database management, and core AI & ML foundations.',
  },
  {
    id: 'narayana-junior-college',
    institution: 'Narayana Junior College',
    program: 'Pre-University / Intermediate Education',
    location: 'Kadapa, Andhra Pradesh',
    status: 'Completed',
    details: 'Completed higher secondary education prior to joining REVA University.',
  },
  {
    id: 'nagarjuna-school',
    institution: 'Nagarjuna School',
    program: 'Secondary School Education',
    status: 'Completed',
    details: 'Completed foundational schooling.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    category: 'Programming',
    summary: 'Core procedural and scripting foundations for problem solving and application logic.',
    skills: ['C Programming Fundamentals', 'Python'],
  },
  {
    id: 'web-development',
    category: 'Web Development',
    summary: 'Structuring responsive, accessible user interfaces and client-side web applications.',
    skills: ['Frontend Development'],
  },
  {
    id: 'database',
    category: 'Database',
    summary: 'Organizing relational data models, structured queries, and application storage.',
    skills: ['Database Management'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'taskflow',
    title: 'TaskFlow — To-Do List Manager',
    description:
      'A task management web application using React, TypeScript, and Supabase, demonstrating CRUD operations.',
    technologies: ['React', 'TypeScript', 'Supabase'],
    category: 'web',
    image: '/src/assets/images/project_taskflow_1796383651365.jpg',
    githubProfileUrl: 'https://github.com/pragna165',
    repoPlaceholderNote:
      'Direct repository URL not yet provided. The GitHub link navigates to Pragna Onteddu’s GitHub profile.',
    demoPlaceholderNote:
      'Live demo URL placeholder — deploy and attach the hosted TaskFlow URL when ready.',
  },
  {
    id: 'hospital-scan-booking',
    title: 'Hospital Scan Booking System',
    description: 'A web application project for booking medical scans.',
    technologies: ['Web Application', 'Frontend Development'],
    category: 'web',
    image: '/src/assets/images/project_hospital_booking_1796383649834.jpg',
    githubProfileUrl: 'https://github.com/pragna165',
    repoPlaceholderNote:
      'Direct repository URL not yet provided. The GitHub link navigates to Pragna Onteddu’s GitHub profile.',
    demoPlaceholderNote:
      'Live demo URL placeholder — attach the deployment link once hosted.',
  },
  {
    id: 'teamconnect',
    title: 'TeamConnect',
    description:
      'A team collaboration application concept for accessing teams, chatting, uploading files, and managing work.',
    technologies: ['Application Concept', 'Collaboration Workflow'],
    category: 'web',
    image: '/src/assets/images/project_teamconnect_1796383650062.jpg',
    githubProfileUrl: 'https://github.com/pragna165',
    repoPlaceholderNote:
      'Direct repository URL not yet provided. The GitHub link navigates to Pragna Onteddu’s GitHub profile.',
    demoPlaceholderNote:
      'Concept showcase placeholder — attach prototype or live preview link when available.',
  },
  {
    id: 'resume-analyzer',
    title: 'Resume Analyzer',
    description:
      'A Python project that checks resumes for possible issues and helps users review them for placements.',
    technologies: ['Python', 'Placement Review'],
    category: 'systems',
    image: '/src/assets/images/project_resume_analyzer_1796383649740.jpg',
    githubProfileUrl: 'https://github.com/pragna165',
    repoPlaceholderNote:
      'Direct repository URL not yet provided. The GitHub link navigates to Pragna Onteddu’s GitHub profile.',
    demoPlaceholderNote:
      'Demo link placeholder — attach a runnable demo or repository release link when ready.',
  },
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor',
    description: 'A menu-driven C project for drawing and managing basic 2D shapes.',
    technologies: ['C Programming', 'Menu-Driven CLI'],
    category: 'systems',
    image: '/src/assets/images/project_graphics_editor_1796383648968.jpg',
    githubProfileUrl: 'https://github.com/pragna165',
    repoPlaceholderNote:
      'Direct repository URL not yet provided. The GitHub link navigates to Pragna Onteddu’s GitHub profile.',
    demoPlaceholderNote:
      'Demo link placeholder — C console/graphics executable preview not hosted online.',
  },
];

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
];
