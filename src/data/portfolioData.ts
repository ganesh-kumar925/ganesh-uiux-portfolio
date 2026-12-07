// Portfolio Data — Pathakota Ganesh Kumar Reddy

export const profile = {
  name: 'Pathakota Ganesh Kumar Reddy',
  shortName: 'Ganesh Kumar Reddy',
  role: 'Full Stack Web Developer',
  roleAlt: 'React & Node.js Developer',
  photo: '/profile.jpg?v=3',
  tagline: 'Crafting robust full-stack web applications and seamless digital experiences with modern code.',
  email: 'pathakotaganeshkr3@gmail.com',
  github: 'https://github.com/ganesh-kumar925',
  linkedin: 'https://www.linkedin.com/in/ganesh-kumar-1415563b3',
  location: 'Vadodara, Gujarat',
  availability: 'Open to Internships & Full-Stack Roles',
  education: {
    degree: 'B.Tech in Computer Science and Engineering (Cloud Computing)',
    university: 'Parul University',
    location: 'Vadodara, Gujarat',
    graduation: '2027',
    cgpa: '7.75',
    focusAreas: [
      'Cloud Computing & AWS Foundations',
      'Full-Stack Web Engineering',
      'Data Structures & Algorithms',
      'Database Systems (MongoDB & SQL)',
    ],
  },
};

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: 'Internship' | 'Projects' | 'Academic';
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  color: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 'codsoft-intern',
    role: 'Web Development Intern',
    organization: 'CodSoft',
    type: 'Internship',
    period: 'Internship Experience',
    location: 'Remote',
    summary:
      'Built interactive web applications focused on clean UI flows, single-task screen clarity, and responsive frontend state management.',
    highlights: [
      'Designed and shipped Quiz Master — supporting custom quiz creation, timed attempts, instant scoring, and post-submission answer comparison.',
      'Deployed production frontend build on Vercel with clean GitHub source tracking.',
    ],
    tags: ['React', 'JavaScript', 'CSS', 'Vercel'],
    color: '#7c6ef5',
  },
  {
    id: 'fullstack-builder',
    role: 'Full-Stack Web Developer (Independent Projects)',
    organization: 'Self-Directed Engineering',
    type: 'Projects',
    period: 'Ongoing',
    location: 'Vadodara, Gujarat',
    summary:
      'Architecting end-to-end MERN and Node.js applications from database schema design to responsive frontend interfaces.',
    highlights: [
      'Shipped PizzaCraft (React, Vite, Node.js, Express, MongoDB) with JWT authentication, category filtering, and shopping cart state on Render.',
      'Engineered Life Drop blood bank management prototype using Express, SQLite, and an integrated AI assistant chatbot.',
      'Currently building an AI Resume Builder using React, Tailwind CSS, Node.js, Express, and MongoDB.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'SQLite'],
    color: '#fb7185',
  },
  {
    id: 'parul-cse',
    role: 'B.Tech CSE (Cloud Computing) Undergraduate',
    organization: 'Parul University',
    type: 'Academic',
    period: '2023 — 2027',
    location: 'Vadodara, Gujarat',
    summary:
      'Pursuing Computer Science and Engineering with specialization in Cloud Computing alongside structured DSA and AWS foundations.',
    highlights: [
      'Maintaining a 7.75 CGPA while balancing full-stack project development.',
      'Completed structured coursework in AWS Academy Cloud Foundations, Coursera, and SkillUp.',
    ],
    tags: ['Cloud Computing', 'AWS Fundamentals', 'Java', 'Python', 'DSA'],
    color: '#34d399',
  },
];

export interface ArchitectureNode {
  layer: string;
  tech: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDesc: string;
  tech: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  status: 'live' | 'local' | 'wip';
  category: 'fullstack' | 'frontend' | 'wip';
  color: string;
  features: string[];
  decisions: string;
  limitations: string | null;
  architecture: ArchitectureNode[];
}

export const projects: ProjectItem[] = [
  {
    id: 'pizzacraft',
    title: 'PizzaCraft',
    subtitle: 'Full-Stack E-Commerce Platform',
    description:
      'A full-stack e-commerce web application for a pizza brand — built with a focus on clear product browsing, smooth cart interactions, and secure user authentication. Designed with clean UI patterns and fast-loading React components.',
    longDesc:
      'PizzaCraft is a complete e-commerce solution featuring product listing pages, a dynamic cart system, and JWT-based authentication. The frontend uses React and Vite for a snappy experience, while the backend is powered by Node.js, Express, and MongoDB. I focused on intuitive navigation and a clear visual hierarchy to guide users from browsing to checkout.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://pizzacraft-frontend-tvry.onrender.com/',
    githubUrl: null,
    featured: true,
    status: 'live',
    category: 'fullstack',
    color: '#fb7185',
    features: [
      'Product browsing with category filters',
      'Shopping cart with quantity management',
      'JWT-based user authentication',
      'Responsive layout across devices',
    ],
    decisions: 'Chose a warm, food-friendly color palette to aid appetite appeal. Kept checkout flow minimal — reduced steps to lower cart abandonment.',
    limitations: 'Deployed on Render free tier — cold start may cause initial load delay.',
    architecture: [
      { layer: 'Client UI', tech: 'React + Vite' },
      { layer: 'Auth Layer', tech: 'JWT Middleware' },
      { layer: 'API Server', tech: 'Node.js + Express' },
      { layer: 'Database', tech: 'MongoDB' },
    ],
  },
  {
    id: 'lifedrop',
    title: 'Life Drop',
    subtitle: 'Blood Bank Management Platform',
    description:
      'A full-stack blood bank management platform with donor registration, blood inventory tracking, request management, and an integrated AI chatbot for user assistance. Completed locally; no public deployment available.',
    longDesc:
      'Life Drop was designed to simplify blood bank operations — connecting donors with recipients and helping administrators track inventory. The AI chatbot assists users in finding blood availability and understanding the donation process. Built with React on the frontend, Node.js + Express on the backend, and SQLite for structured data storage.',
    tech: ['React', 'Node.js', 'Express', 'SQLite', 'AI Chatbot'],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    status: 'local',
    category: 'fullstack',
    color: '#fb7185',
    features: [
      'Donor and recipient registration',
      'Blood inventory tracking by type',
      'Request and fulfillment management',
      'AI chatbot for user queries',
    ],
    decisions: 'SQLite was chosen for its simplicity and zero-config setup suitable for a local prototype. The AI chatbot was integrated to reduce the cognitive load of navigating blood type compatibility.',
    limitations: 'Currently runs locally only — no live deployment. Database uses SQLite, which would need migration to PostgreSQL or MongoDB for production scale.',
    architecture: [
      { layer: 'Client Portal', tech: 'React UI' },
      { layer: 'Assistant', tech: 'AI Chatbot' },
      { layer: 'REST API', tech: 'Node.js + Express' },
      { layer: 'Relational DB', tech: 'SQLite' },
    ],
  },
  {
    id: 'quizmaster',
    title: 'Quiz Master',
    subtitle: 'Online Quiz Creation & Attempts',
    description:
      'An interactive quiz application where users can create quizzes, attempt them, review answers, and see detailed score breakdowns. Built during a CodSoft internship.',
    longDesc:
      'Quiz Master supports two primary flows — quiz creation (defining questions, options, and correct answers) and quiz attempts (answering questions, instant scoring, and reviewing results). The interface is straightforward and designed around clarity — each screen focuses on a single task.',
    tech: ['React', 'JavaScript', 'CSS'],
    liveUrl: 'https://cod-soft-online-quiz-maker.vercel.app/',
    githubUrl: 'https://github.com/ganesh-kumar925/CodSoft-Online-Quiz-Maker',
    featured: false,
    status: 'live',
    category: 'frontend',
    color: '#7c6ef5',
    features: [
      'Quiz creation with custom questions',
      'Timed quiz attempts',
      'Score calculation and review',
      'Answer comparison after submission',
    ],
    decisions: 'Kept the UI clean and distraction-free during quiz attempts to help users focus.',
    limitations: null,
    architecture: [
      { layer: 'Builder Flow', tech: 'React Forms' },
      { layer: 'Timer & State', tech: 'JavaScript Hooks' },
      { layer: 'Hosting', tech: 'Vercel Edge' },
    ],
  },
  {
    id: 'habitflow',
    title: 'HabitFlow',
    subtitle: 'Habit & Productivity Tracker',
    description:
      'A web application for building and tracking daily habits and productivity routines — with visual progress indicators and streak tracking.',
    tech: ['React', 'JavaScript', 'CSS'],
    liveUrl: 'https://habit-flow-dusky-one.vercel.app/',
    githubUrl: null,
    featured: false,
    status: 'live',
    category: 'frontend',
    color: '#34d399',
    longDesc:
      'HabitFlow helps users stay consistent with daily routines through clean streak tracking, completion toggles, and visual progress indicators.',
    features: [
      'Daily habit creation and completion tracking',
      'Visual progress indicators and streak counts',
      'Clean distraction-free responsive interface',
    ],
    decisions: 'Focused on fast daily check-ins and high-contrast completion feedback to make routine tracking effortless.',
    limitations: null,
    architecture: [
      { layer: 'Tracker UI', tech: 'React Components' },
      { layer: 'Streak Logic', tech: 'JavaScript ES6+' },
      { layer: 'Deployment', tech: 'Vercel' },
    ],
  },
  {
    id: 'taskmanager',
    title: 'Task Manager',
    subtitle: 'Task Organization App',
    description:
      'A browser-based task organization application built with vanilla HTML, CSS, and JavaScript. Supports adding, completing, and removing tasks with a clean minimal UI.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    status: 'local',
    category: 'frontend',
    color: '#a78bfa',
    longDesc:
      'A lightweight, zero-dependency task manager built using core web fundamentals (HTML, CSS, and vanilla JavaScript) to practice DOM manipulation and state updates.',
    features: [
      'Add, complete, and remove tasks dynamically',
      'Minimalist, clutter-free layout',
      'Pure vanilla JavaScript DOM state management',
    ],
    decisions: 'Built without frameworks to strengthen foundational JavaScript and CSS layout skills.',
    limitations: null,
    architecture: [
      { layer: 'Markup', tech: 'Semantic HTML5' },
      { layer: 'Styling', tech: 'CSS3 Layout' },
      { layer: 'Logic', tech: 'Vanilla DOM JS' },
    ],
  },
  {
    id: 'luxephotos',
    title: 'Luxe Photos',
    subtitle: 'Photography Gallery Frontend',
    description:
      'A frontend-only photography gallery built with React and Vite. Focused on elegant image presentation, grid layouts, and responsive design.',
    tech: ['React', 'Vite', 'CSS'],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    status: 'local',
    category: 'frontend',
    color: '#fbbf24',
    longDesc:
      'Luxe Photos is a curated photography showcase exploring responsive CSS grid layouts, image framing, and visual hierarchy in React + Vite.',
    features: [
      'Responsive gallery grid layout',
      'Clean typography and image-first framing',
      'Fast Vite-powered component rendering',
    ],
    decisions: 'Used restrained dark framing and generous spacing so photographs remain the visual focal point.',
    limitations: null,
    architecture: [
      { layer: 'Gallery Grid', tech: 'Responsive CSS' },
      { layer: 'View Layer', tech: 'React + Vite' },
    ],
  },
  {
    id: 'airesume',
    title: 'AI Resume Builder',
    subtitle: 'Work in Progress',
    description:
      'An in-progress AI-powered resume builder that helps users generate professional resumes from structured input using an AI API. Currently under active development.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: null,
    githubUrl: null,
    featured: false,
    status: 'wip',
    category: 'wip',
    color: '#fbbf24',
    longDesc:
      'Currently building an end-to-end resume builder combining structured multi-step form inputs with AI-assisted content refinement and clean print-ready templates.',
    features: [
      'Structured resume section editor',
      'AI API integration for bullet refinement',
      'Full-stack MERN persistence',
    ],
    decisions: 'Designed around structured form steps to prevent formatting inconsistency while editing content.',
    limitations: 'Currently under active development.',
    architecture: [
      { layer: 'Editor UI', tech: 'React + Tailwind' },
      { layer: 'AI Service', tech: 'LLM API' },
      { layer: 'Backend', tech: 'Node + Express' },
      { layer: 'Storage', tech: 'MongoDB' },
    ],
  },
];

export const skillGroups = [
  {
    label: 'Design',
    color: '#7c6ef5',
    items: [
      'Visual Hierarchy',
      'Layout & Spacing',
      'Color Theory',
      'Responsive Design',
      'Usability Principles',
      'Accessibility (WCAG basics)',
      'Typography',
      'Figma (Beginner)',
    ],
  },
  {
    label: 'Frontend',
    color: '#fb7185',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'Vite',
      'Tailwind CSS',
    ],
  },
  {
    label: 'Backend & Data',
    color: '#34d399',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'SQLite',
      'SQL',
    ],
  },
  {
    label: 'Languages & DSA',
    color: '#fbbf24',
    items: ['Java', 'Python', 'Data Structures', 'Algorithms'],
  },
  {
    label: 'Tools & Platforms',
    color: '#a78bfa',
    items: [
      'Git & GitHub',
      'VS Code',
      'Vercel',
      'Netlify',
      'Render',
      'AWS (Fundamentals)',
    ],
  },
];

export const techTicker = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'JavaScript ES6+',
  'SQLite & SQL',
  'Vite',
  'Java',
  'Python',
  'REST APIs',
  'AWS Fundamentals',
  'Git & GitHub',
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  duration?: string;
  verifyUrl?: string;
  description: string;
  color: string;
  icon: string;
  fileName: string;
  fileUrl: string;
  isAvailable: boolean;
  skills: string[];
}

export const certificates: CertificateItem[] = [
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy',
    issuedDate: 'Jul 30, 2026',
    duration: '20 hours',
    credentialId: 'Credly Digital Badge',
    verifyUrl: 'https://www.credly.com/go/hU78FOzX',
    description:
      'Completed the 20-hour AWS Academy Cloud Foundations training badge covering cloud concepts, core AWS services, security, architecture, and pricing.',
    color: '#fbbf24',
    icon: '☁️',
    fileName: 'aws-academy-cloud-foundations.pdf',
    fileUrl: '/certificates/aws-academy-cloud-foundations.pdf',
    isAvailable: false,
    skills: ['Cloud Concepts', 'AWS Core Services', 'Security & IAM', 'Cloud Architecture'],
  },
  {
    id: 'coursera-cert',
    title: 'Introduction to Project Management with ClickUp',
    issuer: 'Coursera',
    issuedDate: 'Sep 21, 2026',
    credentialId: 'TLRGVYAQ8FAQ',
    verifyUrl: 'https://coursera.org/verify/TLRGVYAQ8FAQ',
    description:
      'Completed the Coursera Project Certificate on organizing workflows, task hierarchies, and team project management using ClickUp.',
    color: '#7c6ef5',
    icon: '🎓',
    fileName: 'coursera-certificate.pdf',
    fileUrl: '/certificates/coursera-certificate.pdf',
    isAvailable: false,
    skills: ['Project Management', 'ClickUp Workflows', 'Task Organization'],
  },
  {
    id: 'skillup-cert',
    title: 'Introduction to Generative AI Studio',
    issuer: 'SkillUP · Google Cloud',
    issuedDate: 'Sep 21, 2026',
    credentialId: 'Code: 10767164',
    description:
      'Completed the Google Cloud course on Simplilearn SkillUP exploring Generative AI Studio fundamentals and prompt-driven AI workflows.',
    color: '#34d399',
    icon: '✨',
    fileName: 'skillup-certificate.pdf',
    fileUrl: '/certificates/skillup-certificate.pdf',
    isAvailable: false,
    skills: ['Generative AI', 'Google Cloud', 'AI Studio Fundamentals'],
  },
];

export const navLinks = [
  { label: 'About', href: 'about' },
  { label: 'Experience', href: 'experience' },
  { label: 'Skills', href: 'skills' },
  { label: 'Projects', href: 'projects' },
  { label: 'Certificates', href: 'certificates' },
  { label: 'Education', href: 'education' },
  { label: 'Contact', href: 'contact' },
];
