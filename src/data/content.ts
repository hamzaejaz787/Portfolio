export type NavLink = {
  label: string
  href: string
}

export type Stat = {
  value: string
  label: string
}

export type SkillGroup = {
  category: string
  skills: string[]
}

export type ExperienceItem = {
  company: string
  role: string
  location: string
  period: string
  points: string[]
}

export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'Internal'

export type Project = {
  title: string
  description: string
  tags: string[]
  category: ProjectCategory
  year: string
  image?: string
  previewUrl?: string
  codeUrl?: string
  coverIcon?: 'rfid' | 'dashboard' | 'folder' | 'bot' | 'terminal' | 'plug'
  coverLabel?: string
  note?: string
}

export type Social = {
  label: string
  handle: string
  href: string
  icon: 'mail' | 'github' | 'linkedin' | 'upwork'
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const stats: Stat[] = [
  { value: '5+', label: 'Years experience' },
  { value: '40+', label: 'Projects delivered' },
  { value: '50+', label: 'Countries supported' },
  { value: '2020', label: 'Freelancing since' },
]

export const marqueeItems = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Supabase',
  'PostgreSQL',
  'Prisma',
  'Strapi',
  'Firebase',
  'Azure',
  'AWS',
  'Docker',
  'Stripe',
  'GraphQL',
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      'HTML5',
      'CSS3',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind',
      'Shadcn/ui',
      'Bootstrap',
    ],
  },
  {
    category: 'Backend & Database',
    skills: [
      'Node.js',
      'Prisma',
      'PostgreSQL',
      'Supabase',
      'MongoDB',
      'Firebase',
      'Redis',
    ],
  },
  {
    category: 'APIs & Integrations',
    skills: ['REST API', 'GraphQL', 'Webhooks', 'Stripe'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['Azure', 'AWS (EC2, Lightsail, S3)', 'Nginx', 'Docker'],
  },
  {
    category: 'AI-Assisted Development',
    skills: ['Claude', 'Qwen', 'Base44', 'MCP'],
  },
  {
    category: 'Platforms & Tools',
    skills: ['Strapi', 'WordPress'],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'One World Rental',
    role: 'Full Stack Developer',
    location: 'Islamabad',
    period: 'Aug 2024 — Present',
    points: [
      'Developed a full B2C e-commerce platform with Next.js, handling both frontend and backend development and integrating IntelliEvent for event management capabilities.',
      'Built an interactive operations dashboard with real-time data tracking and intelligent alerts, unifying visibility across 50+ country operations and eliminating missed orders that were previously falling through the cracks.',
      'Architected and shipped scalable web applications using Next.js, Strapi CMS, and TailwindCSS, owning the full lifecycle from design to production deployment on Microsoft Azure.',
      'Leading Horizon RFID: a React Native scanner, on-prem RFID readers, a Next.js dashboard, and a Firebase backend, validating checkout and check-in against the ERP in real time.',
      'Built internal tools with Base44, including an event registration portal with automated confirmation emails and an iPad checkout app with QR receipts and thermal receipt printing, working in staged prompts and running security and bug audits before launch.',
      'Use Claude and Qwen daily for architecture decisions, debugging, and CI/CD troubleshooting, and review and test every change before it ships.',
    ],
  },
  {
    company: 'CyberxStudio',
    role: 'Frontend Developer',
    location: 'Islamabad',
    period: 'Nov 2023 — Aug 2024',
    points: [
      'Developed and maintained a secure, high-performance website for Ferrotechnics, collaborating directly with the client to deliver bespoke solutions on schedule.',
      'Built a HIPAA-compliant healthcare document management platform in Next.js, implementing AES-256 encryption, role-based access control, and automated audit trails for regulatory compliance.',
      'Built scalable web applications using Next.js, Strapi, and TailwindCSS, overseeing full-cycle development and seamless CMS integration.',
      'Converted Figma designs into pixel-perfect responsive websites, boosting user engagement through close collaboration with the SEO team.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Full Stack Developer',
    location: 'Remote',
    period: 'Aug 2020 — Sept 2024',
    points: [
      'Designed and developed 20+ SaaS platforms for startups using both MERN and Next.js stacks, contributing directly to client revenue growth.',
      'Built responsive, high-performance websites for businesses serving 500+ customers, maintaining quick load times and consistent cross-device UX.',
      'Managed the full project lifecycle independently — from requirements and architecture to deployment on AWS (EC2, S3, Lightsail).',
    ],
  },
  {
    company: 'Rezolvat',
    role: 'Frontend Developer Intern',
    location: 'Rawalpindi',
    period: 'Oct 2022 – Jan 2023',
    points: [
      'Contributed to full-stack development of RezoQuick, a task marketplace platform: built the ReactJS frontend and assisted with the MongoDB, Node.js, and Express backend.',
      'Helped establish a dynamic marketplace enabling individuals and businesses to delegate tasks, supporting a community of skilled freelancers.',
    ],
  },
  {
    company: 'Interns Pakistan',
    role: 'Frontend Developer Intern',
    location: 'Remote',
    period: 'Feb 2022 – Mar 2022',
    points: [
      'Developed a WordPress website using HTML, CSS, PHP, jQuery, and JavaScript during a one-month intensive internship.',
    ],
  },
  {
    company: 'UB Enterprises',
    role: 'Web Developer',
    location: 'Rawalpindi',
    period: 'Apr 2021 – Jun 2021',
    points: [
      'Led end-to-end design and development of the company website, delivering a polished product that matched stakeholder expectations.',
      'Created detailed Figma mockups prior to development, enabling informed design decisions and reducing revision cycles.',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Horizon RFID',
    description:
      'An end-to-end RFID asset-tracking platform: a React Native scanner, on-prem readers, a Next.js operations dashboard, and a Firebase backend validating every checkout and check-in against the ERP in real time.',
    tags: ['Next.js', 'React Native', 'Firebase', 'RFID'],
    category: 'Internal',
    year: '2025',
    coverIcon: 'rfid',
    coverLabel: 'Internal system',
    note: 'Internal system',
  },
  {
    title: 'Instahire',
    description:
      'A B2C rental e-commerce platform with product browsing, checkout, KYC, and payments — built end to end and integrated with IntelliEvent for event operations.',
    tags: ['Next.js', 'React', 'Supabase', 'Stripe'],
    category: 'Full-Stack',
    year: '2025',
    image: '/projects/instahire.jpg',
    previewUrl: 'https://instahire.co.uk',
  },
  {
    title: 'OWR Logistics Dashboard',
    description:
      'A real-time operations dashboard unifying visibility across 50+ country operations, with live status tracking, map views, and intelligent alerts for missed orders.',
    tags: ['React', 'TypeScript', 'Mapbox', 'Recharts'],
    category: 'Internal',
    year: '2025',
    coverIcon: 'dashboard',
    coverLabel: 'Internal system',
    note: 'Internal system',
  },
  {
    title: 'OWR Asset Portal',
    description:
      'A self-serve internal asset portal with Entra ID SSO, per-directory permissions, a full activity log, and an admin panel — replacing manual file distribution.',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Azure'],
    category: 'Internal',
    year: '2025',
    coverIcon: 'folder',
    coverLabel: 'Internal system',
    note: 'Internal system',
  },
  {
    title: 'Laptop Rental Australia',
    description:
      'A high-performance rental storefront built with Next.js and Strapi, featuring a CMS-driven catalogue, smooth Framer Motion interactions, and a clean checkout flow.',
    tags: ['Next.js', 'Strapi', 'Tailwind', 'Framer Motion'],
    category: 'Full-Stack',
    year: '2024',
    image: '/projects/laptop-rental.jpg',
    previewUrl: 'https://laptop-rental.com.au',
    codeUrl: 'https://github.com/hamzaejaz787/laptop-rental',
  },
  {
    title: 'Big0',
    description:
      'A modern marketing and content platform powered by Strapi and Supabase, with a custom component library and a fully CMS-managed page builder.',
    tags: ['Next.js', 'Strapi', 'Supabase', 'Shadcn/ui'],
    category: 'Full-Stack',
    year: '2024',
    image: '/projects/big0.jpg',
    previewUrl: 'https://big0.dev/',
    codeUrl: 'https://github.com/hamzaejaz787/big-o',
  },
  {
    title: 'Odysseus',
    description:
      'A self-hosted, local-first AI workspace: multi-model chat, autonomous agents, MCP tools, RAG memory, email, calendar, and document editing — running on your own hardware.',
    tags: ['Python', 'FastAPI', 'MCP', 'ChromaDB'],
    category: 'Full-Stack',
    year: '2025',
    image: '/projects/odysseus.jpg',
    note: 'Source on request',
  },
  {
    title: 'Create Next React App',
    description:
      'A personal scaffolding CLI that generates Next.js or Vite + React projects with Tailwind v4, shadcn/ui, and modular backend, ORM, auth, and state options.',
    tags: ['TypeScript', 'Node.js', 'CLI', 'Next.js'],
    category: 'Full-Stack',
    year: '2025',
    coverIcon: 'terminal',
    coverLabel: 'Developer tool',
    note: 'Developer tool',
  },
  {
    title: 'Event Registration Portal',
    description:
      'A public registration portal for a corporate event, with a validated sign-up form and an automatic HTML confirmation email, built with Base44 using staged prompts.',
    tags: ['Base44', 'Forms', 'Email Automation'],
    category: 'Full-Stack',
    year: '2026',
    coverIcon: 'folder',
    coverLabel: 'Base44 app',
    note: 'Built with Base44',
  },
  {
    title: 'Event Checkout App',
    description:
      'A staff-operated checkout app for on-site events, running on iPads: QR code receipts, thermal receipt printing, reports, and role-based access with Microsoft sign-in.',
    tags: ['Base44', 'QR Receipts', 'Thermal Printing', 'Microsoft Auth'],
    category: 'Full-Stack',
    year: '2026',
    coverIcon: 'dashboard',
    coverLabel: 'Base44 app',
    note: 'Built with Base44',
  },
  {
    title: 'Gantt MULE',
    description:
      'A project management app for teams: tasks and subtasks with dependencies, Gantt and calendar views, planned vs actual progress, and meeting agendas with follow-up tasks.',
    tags: ['Base44', 'Gantt', 'Calendar'],
    category: 'Full-Stack',
    year: '2026',
    coverIcon: 'dashboard',
    coverLabel: 'Base44 app',
    note: 'Built with Base44',
  },
  {
    title: 'Pipedrive Integration',
    description:
      'A WordPress plugin that turns form submissions into qualified Pipedrive leads — matching organizations and people, encrypting API tokens, and logging every failure.',
    tags: ['WordPress', 'PHP', 'REST API', 'Pipedrive'],
    category: 'Full-Stack',
    year: '2024',
    coverIcon: 'plug',
    coverLabel: 'WordPress plugin',
    note: 'Source on request',
  },
  {
    title: 'Army Welfare Trust',
    description:
      'A large institutional website with a custom Strapi backend, animated sections, and a responsive Bootstrap front end serving thousands of visitors.',
    tags: ['React', 'Bootstrap', 'Strapi', 'Framer Motion'],
    category: 'Frontend',
    year: '2023',
    image: '/projects/awt.jpg',
    previewUrl: 'https://awt.com.pk/',
  },
  {
    title: 'Turning Pages Foundation',
    description:
      'A nonprofit foundation website built in WordPress and Elementor, including donation flows through Stripe and an easy-to-manage content structure.',
    tags: ['WordPress', 'Elementor', 'Stripe'],
    category: 'Frontend',
    year: '2023',
    image: '/projects/turning-pages.jpg',
    previewUrl: 'https://turningpagesfoundation.org/',
  },
  {
    title: 'Ferrotechnics',
    description:
      'A bespoke, high-performance corporate website delivered directly with the client — from layout and interactions to production deployment.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Frontend',
    year: '2023',
    image: '/projects/ferrotechnics.jpg',
    previewUrl: 'https://www.ferrotechnics.com/',
  },
  {
    title: 'Perry Aircon',
    description:
      'A responsive marketing site for an HVAC company, built with React and Headless UI with a focus on clarity, speed, and mobile usability.',
    tags: ['React', 'Headless UI', 'CSS3'],
    category: 'Frontend',
    year: '2022',
    image: '/projects/perry-aircon.jpg',
    previewUrl: 'https://perryair.com.au/',
  },
  {
    title: 'Fibermax',
    description:
      'A fast, responsive product website for a fiber and telecom supplier, focused on clean presentation and straightforward navigation.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'Frontend',
    year: '2022',
    image: '/projects/fibermax.jpg',
    previewUrl: 'https://fibermax.com.pk/',
  },
]

export const socials: Social[] = [
  {
    label: 'Email',
    handle: 'hejaz389@gmail.com',
    href: 'mailto:hejaz389@gmail.com',
    icon: 'mail',
  },
  {
    label: 'GitHub',
    handle: '@hamzaejaz787',
    href: 'https://github.com/hamzaejaz787/',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'Hamza Ejaz',
    href: 'https://www.linkedin.com/in/hamza-ejaz-78b979186/',
    icon: 'linkedin',
  },
  {
    label: 'Upwork',
    handle: 'Freelancer profile',
    href: 'https://www.upwork.com/freelancers/~01bbd44cd1e1b14675',
    icon: 'upwork',
  },
]

export const resumeUrl = '/Hamza_Ejaz_Full_Stack_Developer.pdf'
export const email = 'hejaz389@gmail.com'
