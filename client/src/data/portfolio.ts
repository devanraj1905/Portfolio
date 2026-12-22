export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface EducationEntry {
  id: string;
  type: 'Education' | 'Internship' | 'Training';
  title: string;
  organization: string;
  duration: string;
  highlight?: string;
  details: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Devarajan M',
  initials: 'DM',
  role: 'Full-Stack Developer',
  location: 'Chennai, Tamil Nadu, India',
  degree: 'B.Tech Artificial Intelligence and Data Science',
  graduationYear: '2026',
  heroIntro:
    "Hi, I'm Devarajan M. I build responsive and scalable web applications using React, Node.js, Express, and MongoDB. I enjoy solving real-world problems and turning ideas into functional digital products.",
  photoUrl: '/assets/images/profile.png',
  resumeUrl: '/assets/docs/Devarajan_M_Resume.pdf?v=20261222',
  resumeDownloadName: 'Devarajan_M_Resume.pdf',
  email: 'devanraj167@gmail.com',
  phoneDisplay: '+91 96298 87503',
  phoneHref: 'tel:+919629887503',
  githubUrl: 'https://github.com/devanraj1905',
  linkedinUrl: 'https://www.linkedin.com/in/devarajan-m-85095937b',
  whatsappUrl:
    'https://wa.me/919629887503?text=Hi%20Devarajan%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a Software Developer with hands-on experience building full-stack web applications using JavaScript, React.js, Node.js, Express.js, and MongoDB.',
  'I have experience developing RESTful APIs, implementing JWT authentication and role-based authorization, managing databases, and integrating third-party services.',
  'I focus on writing clean, maintainable code and building practical applications that solve real-world problems.',
  'I continuously improve my technical skills through hands-on projects and practical learning.',
];

export const PROFESSIONAL_FACTS: Array<{ label: string; value: string }> = [
  { label: 'Name', value: 'Devarajan M' },
  { label: 'Role', value: 'Full-Stack Developer' },
  { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
  { label: 'Degree', value: 'B.Tech Artificial Intelligence and Data Science' },
  { label: 'Graduation', value: '2026' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Development',
    items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Backend Development',
    items: ['Node.js', 'Express.js', 'REST API Development'],
  },
  {
    title: 'Database',
    items: ['MongoDB', 'Mongoose'],
  },
  {
    title: 'Programming Languages',
    items: ['Java', 'JavaScript'],
  },
  {
    title: 'Tools and Version Control',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm'],
  },
];

// Configurable project URLs: leave empty to fall back to PORTFOLIO_PROFILE.githubUrl until live/repo URLs are added.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'buyit',
    name: 'BuyIt',
    subtitle: 'E-commerce Application',
    description:
      'A full-stack e-commerce application that provides product browsing, category filtering, cart management, and order workflows.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'Razorpay'],
    features: [
      'Product browsing and category filtering',
      'Shopping cart management',
      'User authentication using JWT',
      'HTTP-only cookie authentication',
      'Role-based authorization',
      'Admin and user operations',
      'Cloudinary product image management',
      'Razorpay payment integration',
      'Server-side payment verification',
      'REST API integration',
    ],
    githubUrl: 'https://github.com/devanraj1905/E--commerce',
    liveUrl: 'https://frontend-ebon-seven-51.vercel.app/',
  },
  {
    id: 'cricket-manager',
    name: 'Cricket Tournament & Stats Manager',
    subtitle: 'Sports Analytics & Management Platform',
    description:
      'A cricket tournament management platform designed to manage tournaments, teams, players, matches, and player statistics.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: [
      'Tournament management',
      'Team and player management',
      'Player search and selection',
      'Match management',
      'Player statistics',
      'JWT authentication',
      'HTTP-only cookies',
      'Role-based access control',
      'Player, Admin, and Viewer roles',
      'MongoDB aggregation pipelines',
    ],
    githubUrl: 'https://github.com/devanraj1905/Cricket-Tournament-Management',
    liveUrl: 'https://cricket-tournament-management.vercel.app/',
  },
  {
    id: 'movie-vault',
    name: 'Movie Vault',
    subtitle: 'Movie Discovery Platform',
    description:
      'A responsive movie discovery application that integrates the TMDB REST API to provide movie search and filtering functionality.',
    technologies: ['React', 'Bootstrap', 'TMDB API', 'Vercel'],
    features: [
      'Movie discovery',
      'Real-time search',
      'Movie filtering',
      'TMDB API integration',
      'Asynchronous API requests',
      'Reusable React components',
      'Responsive design',
      'Cross-browser testing',
    ],
    githubUrl: 'https://github.com/devanraj1905/Movie_Vault',
    liveUrl: 'https://movie-vault-blond.vercel.app/',
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'btech-ai-ds',
    type: 'Education',
    title: 'B.Tech — Artificial Intelligence and Data Science',
    organization: 'Gnanamani College of Technology, Namakkal',
    duration: '2022 – 2026',
    highlight: 'CGPA: 7.3',
    details: [
      'Core coursework across data structures, algorithms, database management systems, and software engineering.',
    ],
  },
  {
    id: 'besant-internship',
    type: 'Internship',
    title: 'Java Developer Intern — Besant Technologies',
    organization: 'Besant Technologies',
    duration: 'November 2025 – December 2025',
    details: [
      'Developed Java mini-applications using OOP principles.',
      'Practiced modular programming and debugging.',
      'Worked on clean code practices and technical documentation.',
    ],
  },
  {
    id: 'ict-infosys-training',
    type: 'Training',
    title: 'Software Development Training — ICT Academy – Infosys Foundation',
    organization: 'ICT Academy – Infosys Foundation',
    duration: 'Certification Program',
    details: [
      'Software development fundamentals.',
      'Programming logic.',
      'MySQL fundamentals.',
      'CRUD operations.',
      'Relational database concepts.',
    ],
  },
];
