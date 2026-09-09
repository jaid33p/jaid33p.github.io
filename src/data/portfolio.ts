import type { Experience, Project, SkillGroup, Education, SocialLink } from '../types';

export const experiences: Experience[] = [
  {
    company: 'Mayfair Village Inc.',
    role: 'Software Engineer',
    period: 'Jan 2025 – Jul 2025',
    location: 'Montreal, QC',
    bullets: [
      'Rebuilt an AI-driven web app with modular, accessible React components styled with TailwindCSS, aligned with Figma designs.',
      'Integrated OAuth 2.0 and SSO authentication to streamline user access and minimize onboarding friction.',
      'Connected Stripe for seamless payment processing and automated billing across 100+ monthly transactions.',
      'Refactored frontend and backend architecture using React, TypeScript, and Java to improve application performance and scalability.',
      'Added Sentry for real-time error tracking and alerts, enhancing stability and cutting debugging time by 40%.',
      'Developed end-to-end automated tests using Playwright to increase test coverage and reduce reliance on manual QA.',
    ],
    tags: ['React', 'TypeScript', 'Java', 'TailwindCSS', 'OAuth 2.0', 'Stripe', 'Sentry', 'Playwright'],
  },
  {
    company: 'Infosys',
    role: 'Senior Full Stack Developer',
    period: 'Jul 2021 – Nov 2022',
    location: 'Chandigarh, India',
    bullets: [
      'Engineered a high-performance airmiles application with optimized sitemaps and reusable components in Hippo CMS (Java, React, TypeScript), cutting page load time by 25% for 50,000+ users.',
      'Designed and delivered multiple product features and custom solutions, improving user engagement and supporting marketing teams in meeting campaign objectives.',
      'Developed robust REST APIs and modular backend components in Spring Boot, improving system throughput and supporting concurrent user traffic at scale.',
      'Architected and deployed a highly available, fault-tolerant AWS infrastructure with auto-scaling and CI/CD pipelines, improving reliability and streamlining deployments.',
      'Led the adoption of automated end-to-end testing using Playwright, reducing reliance on manual testing and improving overall test efficiency.',
    ],
    tags: ['Java', 'React', 'TypeScript', 'Spring Boot', 'REST APIs', 'AWS', 'CI/CD', 'Playwright'],
  },
  {
    company: 'Infosys',
    role: 'Full Stack Developer',
    period: 'Jan 2021 – Jun 2021',
    location: 'Chandigarh, India',
    bullets: [
      'Developed a web solution for knowledge collection and team knowledge sharing using React, JavaScript, Bootstrap, Spring Boot, and Maven.',
      'Enhanced and streamlined existing applications to improve workflow efficiency and simplify user interfaces.',
      'Collaborated with engineering teams to build internal tools that reduced debugging effort and eliminated repetitive development tasks.',
    ],
    tags: ['React', 'JavaScript', 'Bootstrap', 'Spring Boot', 'Maven'],
  },
];

export const projects: Project[] = [
  {
    title: 'Song Vibe Matcher',
    description:
      'An AI-powered music recommendation app using the Google Gemini 2.0 LLM API to match songs to your mood. Built with a React frontend and Python backend, demonstrating hands-on LLM integration and natural language understanding for personalized recommendations.',
    stack: ['React', 'Python', 'Gemini 2.0 API', 'LLM Integration'],
    githubUrl: 'https://github.com/jaid33p/song-vibe-matcher',
    icon: '🎵',
    accentColor: 'blue',
  },
  {
    title: 'Job Search Orchestration Engine',
    description:
      'A microservices-based job search platform built with Java and Spring Boot, featuring real-time updates via WebSockets and containerized deployment with Docker. Demonstrates distributed systems design, service orchestration, and event-driven architecture at scale.',
    stack: ['Java', 'Spring Boot', 'WebSockets', 'Docker', 'Microservices'],
    githubUrl: 'https://github.com/jaid33p',
    isPrivate: true,
    icon: '⚙️',
    accentColor: 'teal',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['Java', 'TypeScript', 'Python', 'JavaScript', 'SQL', 'HTML5 / CSS3'],
  },
  {
    category: 'Frameworks & AI',
    skills: ['React.js / Next.js', 'Java Spring Boot', 'Node.js', 'TailwindCSS', 'Gemini API (LLM)', 'Claude Code / Cursor'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'GitHub Actions (CI/CD)', 'Git', 'JIRA', 'Postman'],
  },
  {
    category: 'Databases & APIs',
    skills: ['PostgreSQL', 'MongoDB', 'Oracle SQL', 'RESTful APIs', 'React Query / Zustand', 'JWT / OAuth 2.0'],
  },
];

export const education: Education[] = [
  {
    degree: 'Master of Applied Computer Science',
    school: 'Concordia University',
    period: 'Jan 2023 – Dec 2024',
    location: 'Montreal, QC',
    icon: '🎓',
  },
  {
    degree: 'Bachelor of Engineering, Computer Science',
    school: 'Panjab University',
    period: 'Aug 2017 – Apr 2021',
    location: 'Chandigarh, India',
    icon: '📐',
  },
];

export const socialLinks: SocialLink[] = [
  { label: 'jaideep.lallar@gmail.com', url: 'mailto:jaideep.lallar@gmail.com', icon: 'email' },
  { label: 'linkedin.com/in/jaideep-singh99', url: 'https://www.linkedin.com/in/jaideep-singh99/', icon: 'linkedin' },
  { label: 'github.com/jaid33p', url: 'https://github.com/jaid33p', icon: 'github' },
  { label: '514-910-6055', url: 'tel:5149106055', icon: 'phone' },
];
