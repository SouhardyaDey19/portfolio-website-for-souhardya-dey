/**
 * Edit this file to update the content of the portfolio.
 * Links set to `null` render as disabled "coming soon" buttons instead of fake URLs.
 */

export const siteConfig = {
  name: 'Souhardya Dey',
  initials: 'SD',
  title: 'Aspiring AI/ML Engineer',
  subtitle: 'Computer Science Student',

  /** Place your resume at /public/resume.pdf, or set this to null to hide download buttons. */
  resumeUrl: '/resume.pdf' as string | null,

  /** Replace with your real contact details. */
  email: 'hello@example.com',
  linkedinUrl: 'https://www.linkedin.com/in/souhardya-dey-610561358/' as string | null,
  linktreeUrl: 'https://linktr.ee/Maharaj006' as string | null,

  /** Your GitHub username. Powers the GitHub activity section. */
  githubUsername: 'SouhardyaDey19' as string,

  typingRoles: ['AI/ML Engineer', 'Python Developer', 'Problem Solver', 'Tech Enthusiast'],
}

export const githubProfileUrl = siteConfig.githubUsername
  ? `https://github.com/${siteConfig.githubUsername}`
  : null

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export type SkillIcon =
  | 'python'
  | 'c'
  | 'cpp'
  | 'html'
  | 'css'
  | 'js'
  | 'ml'
  | 'ai'
  | 'git'
  | 'github'
  | 'sqlite'

export const skillGroups: { label: string; caption: string; skills: { name: string; icon: SkillIcon }[] }[] = [
  {
    label: 'Programming',
    caption: 'Languages I write in',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cpp' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'js' },
    ],
  },
  {
    label: 'Technologies',
    caption: 'Fields & tools I work with',
    skills: [
      { name: 'Machine Learning', icon: 'ml' },
      { name: 'Artificial Intelligence', icon: 'ai' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'SQLite', icon: 'sqlite' },
    ],
  },
]

export type Project = {
  title: string
  description: string
  tech: string[]
  image: string
  githubUrl: string | null
  demoUrl: string | null
}

/** Sourced from the VooDo repository README. */
export const flagshipProject = {
  title: 'VooDo',
  tagline: 'AI Tech Support Agent',
  description:
    'An autonomous computer-use agent that fixes Windows tech issues by seeing the screen, reasoning about what is wrong with a vision-language model, and acting with mouse and keyboard, like a remote support technician that is available instantly.',
  features: [
    'Screenshot → reason → act loop grounded in the live screen',
    'Control Mode with per-action approval, or Guide Mode that only highlights where to click',
    'Shared fixes knowledge base on Postgres + pgvector with an IT approval workflow',
    'Security layers: tool allow-list, prompt-injection defense, key blocklist and audit logs',
  ],
  tech: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'WebSockets', 'PyAutoGUI', 'Docker', 'PowerShell'],
  image: '/projects/voodo.png',
  repoUrl: 'https://github.com/SouhardyaDey19/VooDo',
  repoSlug: 'SouhardyaDey19/VooDo',
}

export const projects: Project[] = [
  {
    title: 'Banking System Simulation',
    description:
      'A Python-based banking application with account management, authentication and transaction tracking.',
    tech: ['Python', 'SQLite'],
    image: '/projects/banking.png',
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: 'AI-Powered Intelligent Agent',
    description:
      'An AI agent project focused on understanding user requests, processing information and executing intelligent actions.',
    tech: ['Python', 'LLM APIs', 'NLP'],
    image: '/projects/agent.png',
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: 'Intelligent Traffic & Emergency Coordination',
    description:
      'A smart civic technology concept designed to improve traffic monitoring and emergency coordination.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/traffic.png',
    githubUrl: null,
    demoUrl: null,
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering (AI & ML)',
    institution: 'Brainware University',
    specialization: 'Artificial Intelligence and Machine Learning',
    status: 'In progress',
  },
]

export type Achievement = { title: string; issuer?: string; date?: string; url?: string }

/** Add real entries to each category. Empty categories show an "updates coming soon" note. */
export const achievements: { category: string; items: Achievement[] }[] = [
  { category: 'Technical Certifications', items: [] },
  { category: 'Hackathons', items: [] },
  { category: 'Workshops', items: [] },
  { category: 'Technical Events', items: [] },
  { category: 'Academic Achievements', items: [] },
]
