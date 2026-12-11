export type ProjectCategory =
  | 'Web Development'
  | 'C Programming / Graphics Development'
  | 'Python / Application Development';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  collaborationType:
    | 'Collaborative Project'
    | 'Individual Project'
    | 'Collaborative / Referenced Project';
  shortSummary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  imagePath: string;
  imageAlt: string;
  githubUrl: string;
  liveDemoUrl?: string;
  isFeatured?: boolean;
  allowsContributionNotes?: boolean;
  defaultContributionNote?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface ContactDetails {
  linkedin: string;
  email: string;
  phone: string;
  github: string;
}

export const PORTFOLIO_OWNER = {
  name: 'Pragna',
  degree:
    'B.Tech – Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
  college: 'REVA University',
  academicStatus: '2nd Year · 3rd Semester',
  headline: 'Building practical software across web development, databases, Python, and C.',
  aboutIntro:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I am interested in software development, programming, frontend development and building practical technology solutions. I enjoy learning new technologies and developing projects that solve real-world problems.',
  heroImage: '/src/assets/images/hero_developer_desk_1796904028684.jpg',
  heroImageAlt: 'Minimalist sunlit student developer desk with open laptop and engineering notebook',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'spaceslot',
    index: '01',
    title: 'SpaceSlot',
    category: 'Web Development',
    collaborationType: 'Collaborative Project',
    isFeatured: true,
    allowsContributionNotes: true,
    defaultContributionNote:
      'Built as part of a collaborative development team. Add or update your specific frontend, backend, or database contributions here anytime.',
    shortSummary:
      'SpaceSlot is a web-based classroom availability finder designed to simplify room management in educational institutions by helping administrators, faculty, and students identify available rooms from timetable schedules.',
    description:
      'SpaceSlot is a web-based classroom availability finder designed to simplify room management in educational institutions. It connects a React and TypeScript frontend to a Node.js and Express.js backend with Supabase authentication and database services to track room occupancy, compare cross-section timetables, detect and resolve scheduling conflicts, and manage shared facilities like libraries.',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Supabase',
      'Vite',
    ],
    highlights: [
      'Room Availability: Find occupied and available classrooms based on selected time slots',
      'Timetable Management & Conflict Detection: Upload and compare timetables across years and sections to identify overlapping room allocations',
      'Conflict Resolution & Shared Facility Notices: Reassign rooms, remove conflicting entries, and track shared spaces such as libraries',
      'Role-Based Login & Admin OTP Verification: Separate access for Admin, Faculty, and Students with email OTP verification for administrators',
    ],
    imagePath: '/src/assets/images/project_spaceslot_preview_1796904029248.jpg',
    imageAlt: 'SpaceSlot classroom and study-space availability finder interface preview on a laptop',
    githubUrl: 'https://github.com/pragna165/SpaceSlot',
    liveDemoUrl: 'https://spaceslot.onrender.com',
  },
  {
    id: 'teamconnect',
    index: '02',
    title: 'TeamConnect',
    category: 'Web Development',
    collaborationType: 'Individual Project',
    shortSummary:
      'A collaborative workspace platform designed to help teams communicate, organize tasks, share files and manage their work efficiently.',
    description:
      'A collaborative workspace platform designed to help teams communicate, organize tasks, share files and manage their work efficiently. Built with a React and Vite frontend connected to an Express.js backend and Supabase for authentication, PostgreSQL data storage, and file uploads.',
    techStack: [
      'React',
      'JavaScript',
      'CSS',
      'React Router',
      'Node.js',
      'Express.js',
      'Supabase',
      'Vite',
    ],
    highlights: [
      'User authentication and protected team dashboard powered by Supabase Auth',
      'Team member directory with search, announcements board, and real-time chat view',
      'Task management with create, edit, delete, and status filtering controls',
      'File uploads and downloads managed with Supabase Storage',
    ],
    imagePath: '/src/assets/images/project_teamconnect_preview_1796904029956.jpg',
    imageAlt: 'TeamConnect collaborative team workspace preview showing timelines and project cards',
    githubUrl: 'https://github.com/pragna165/TeamConnect',
  },
  {
    id: '2d-graphics-editor',
    index: '03',
    title: '2D Graphics Editor',
    category: 'C Programming / Graphics Development',
    collaborationType: 'Individual Project',
    shortSummary:
      'A 2D graphics editing application developed using C programming. It provides a canvas-based environment for creating and editing simple graphical designs.',
    description:
      'A 2D graphics editing application developed using C programming. It provides a canvas-based environment for creating and editing simple graphical designs, implementing Bresenham line and midpoint circle rasterization algorithms alongside coordinate grid validation and an interactive web ASCII preview.',
    techStack: ['C', 'HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Renders lines, rectangles, circles, and triangles on a coordinate-indexed 2D canvas',
      'Implements Bresenham line drawing and midpoint circle rasterization algorithms in C',
      'Includes bounds-checked coordinate input validation and modular shape management',
      'Includes an automated C validation harness and browser-based ASCII canvas interface',
    ],
    imagePath: '/src/assets/images/project_graphics_editor_1796904031924.jpg',
    imageAlt: '2D Graphics Editor geometric coordinate canvas interface preview',
    githubUrl: 'https://github.com/pragna165/2D-Graphics-Editor',
  },
  {
    id: 'hospital-scan-booking',
    index: '04',
    title: 'Hospital Scan Booking System',
    category: 'Web Development',
    collaborationType: 'Individual Project',
    shortSummary:
      'A web-based hospital scan booking application designed to simplify the process of exploring available medical scans and managing scan appointments.',
    description:
      'A web-based hospital scan booking application designed to simplify the process of exploring available medical scans and managing scan appointments. Built as a single-page application using React, React Router, Vite, and Supabase for structured appointment and scan catalog management.',
    techStack: ['React', 'JavaScript', 'CSS', 'React Router', 'Supabase', 'Vite'],
    highlights: [
      'Clean React and React Router navigation for browsing diagnostic scan services',
      'Appointment scheduling flow backed by Supabase client integration',
      'Responsive interface tailored for desktop and mobile appointment booking',
    ],
    imagePath: '/src/assets/images/project_hospital_booking_1796904031802.jpg',
    imageAlt: 'Hospital Scan Booking System clinical scheduling interface preview',
    githubUrl: 'https://github.com/pragna165/hospital-scan-booking',
  },
  {
    id: 'resume-analyzer',
    index: '05',
    title: 'Resume Analyzer',
    category: 'Python / Application Development',
    collaborationType: 'Collaborative / Referenced Project',
    allowsContributionNotes: true,
    defaultContributionNote:
      'Hosted on @parthi1817/resume_builder and listed as a collaborative / referenced project. Document your specific involvement or review notes here.',
    shortSummary:
      'A resume analysis application designed to help users review resume content and identify possible improvements.',
    description:
      'A resume analysis application designed to help users review resume content and identify possible improvements. Built in Python with Streamlit and PyPDF2 to extract resume text, detect key sections, evaluate skill alignment, and highlight missing role-specific skills.',
    techStack: ['Python', 'Streamlit', 'PyPDF2', 'RapidFuzz'],
    highlights: [
      'PDF resume parsing and section detection (Projects, Internships, Certifications)',
      'Skill extraction using exact matching, aliases, and fuzzy matching with RapidFuzz',
      'Weighted ATS-style scoring breakdown and actionable skill-gap recommendations',
    ],
    imagePath: '/src/assets/images/project_resume_analyzer_1796904031057.jpg',
    imageAlt: 'Resume Analyzer document parsing visualization alongside structured resume pages',
    githubUrl: 'https://github.com/parthi1817/resume_builder',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages used for systems logic, algorithmic problem solving, and scripting.',
    items: ['C', 'Python'],
  },
  {
    id: 'web-technologies',
    index: '02',
    title: 'Web Technologies',
    description: 'Standards-compliant frontend foundations and component-driven UI engineering.',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'database-and-tools',
    index: '03',
    title: 'Database and Development Tools',
    description: 'Relational data modeling, cloud database services, and collaborative version control.',
    items: ['SQL', 'Supabase', 'Git', 'GitHub'],
  },
  {
    id: 'additional-skills',
    index: '04',
    title: 'Additional Skills',
    description: 'Core computer science fundamentals and software engineering strengths.',
    items: [
      'Frontend Development',
      'Database Management',
      'Problem Solving',
      'Data Structures and Algorithms',
    ],
  },
];

export const EDUCATION = [
  {
    degree:
      'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    institution: 'REVA University',
    duration: '2nd Year · 3rd Semester',
    focus:
      'Coursework focused on programming in C and Python, Data Structures and Algorithms, Database Management Systems, and modern frontend web development.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Data Structures and Algorithms',
    issuer: 'Udemy',
    summary:
      'Completed structured coursework on arrays, linked lists, trees, graphs, sorting and searching algorithms, recursion, and algorithmic complexity analysis.',
  },
];

export const DEFAULT_CONTACT_DETAILS: ContactDetails = {
  linkedin: 'https://www.linkedin.com/in/onteddu-pragna-273b85383/',
  email: 'onteddupragna395@gmail.com',
  phone: '8125475778',
  github: 'https://github.com/pragna165',
};
