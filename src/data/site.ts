/**
 * All site content lives here. Nothing in the components hardcodes copy.
 *
 * CONTACT: this one string feeds every email link on the page (contact CTA and
 * footer). Change it here and nothing else needs touching.
 */
export const CONTACT_EMAIL = 'okmnohgfm@gmail.com'

export const profile = {
  name: 'Mohamed Gaber Ismail',
  shortName: 'Mohamed Gaber',
  role: 'Backend-focused full-stack developer',
  trackLead: 'Node.js Track Lead at ZAG ENG Family',
  location: 'Cairo, Egypt',
  availability: 'Open to internships and backend roles',
  lede:
    'I design and ship REST APIs: JWT auth, role middleware, uploads, order flows and the admin endpoints behind them. Node.js, Express and MongoDB, with React and Angular when a project needs a front end.',
  links: {
    github: 'https://github.com/mohamed-gaber1',
    linkedin: 'https://www.linkedin.com/in/mohamed-gaber-19bb1b364',
  },
}

export const about = {
  paragraphs: [
    "I'm a backend-focused full-stack developer in Cairo, and a third-year Information Technology student at the Faculty of Computers and Information, Zagazig University.",
    "I've built and shipped a set of production-style REST APIs: a ride-hailing backend with a full ride lifecycle and wallet settlement, an e-commerce API with OTP email verification and Cloudinary uploads, and store backends with JWT auth, role middleware, order flows and admin endpoints. The part I care about is the part that has to hold: schemas, validation, permissions, transactions.",
    "Since December 2026 I lead the Node.js backend track at ZAG ENG Family, a student tech community. I set the curriculum, the phases and the evaluation, and I run the sessions.",
    "What I want next is a backend internship or junior role on a team that reviews code, where I can take real endpoints from spec to production.",
  ],
  facts: [
    { label: 'Based in', value: 'Cairo, Egypt' },
    { label: 'Leading', value: 'Node.js Backend Track, ZAG ENG Family' },
    { label: 'Studying', value: 'BSc Information Technology, 2024-2028' },
    { label: 'Looking for', value: 'Backend internship or junior role' },
  ],
}

export const skillGroups = [
  {
    title: 'Backend',
    note: 'Where I spend most of my time',
    items: [
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'REST API design',
      'JWT auth',
      'Role middleware',
      'Cloudinary uploads',
      'Validation',
      'Transactions',
    ],
  },
  {
    title: 'Frontend',
    note: 'Enough to ship a working interface',
    items: ['React', 'Angular', 'Bootstrap', 'HTML/CSS'],
  },
  {
    title: 'Also',
    note: 'Coursework, tooling, the rest',
    items: ['SQL', 'C++', 'Git / GitHub', 'Postman'],
  },
]

export type Project = {
  name: string
  kind: string
  blurb: string
  stack: string[]
  repo: string
  demo?: string
  featured?: boolean
}

const gh = 'https://github.com/mohamed-gaber1'

export const projects: Project[] = [
  {
    name: 'backUber',
    kind: 'REST API',
    blurb:
      'A ride-hailing backend built around a full ride lifecycle: request, accept, arrival, start and completion. Fares come from routing distance and split 20/80 between platform and driver, with wallets and settlement, cancellation fees, ratings, complaints and an admin side for the operations behind it.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Routing API'],
    repo: `${gh}/backUber`,
    featured: true,
  },
  {
    name: 'Final-Project-NTI',
    kind: 'Full stack',
    blurb:
      'A complete e-commerce application shipped end to end: an Angular storefront on an Express and MongoDB API, with JWT sessions, OTP email verification at signup and product images served through Cloudinary.',
    stack: ['Angular', 'Express', 'MongoDB', 'JWT', 'OTP email', 'Cloudinary'],
    repo: `${gh}/Final-Project-NTI`,
    featured: true,
  },
  {
    name: 'backFitFlex',
    kind: 'REST API',
    blurb:
      'E-commerce API for a fitness store: products, categories, offers and banners, an order flow, JWT auth and Cloudinary image handling.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Cloudinary'],
    repo: `${gh}/backFitFlex`,
    demo: 'https://back-fit-flex.vercel.app',
  },
  {
    name: 'backcloses',
    kind: 'REST API',
    blurb:
      "REST API behind a men's clothing store: authentication, an order pipeline and product image uploads.",
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Cloudinary'],
    repo: `${gh}/backcloses`,
  },
  {
    name: 'codeZone',
    kind: 'REST API',
    blurb:
      'Backend for an online courses platform: users, courses, JWT authentication and file uploads for course material.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'File uploads'],
    repo: `${gh}/codeZone`,
  },
  {
    name: 'finalProject_Team5',
    kind: 'Team API',
    blurb:
      'Team e-commerce backend: products, orders, a wishlist and a contact endpoint, with JWT authentication throughout.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    repo: `${gh}/finalProject_Team5`,
  },
  {
    name: 'Shoply',
    kind: 'Team full stack',
    blurb:
      'DeepDive team final project: a full-stack shop with a React front end talking to a Node and Express API, deployed with a live demo.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    repo: `${gh}/DeepDive-FinalProject`,
    demo: 'https://deep-dive-final-project.vercel.app',
  },
  {
    name: 'Zag-Eng-task5',
    kind: 'REST API',
    blurb:
      'A secure task management API: authentication, role-based access, and file uploads for attachments.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Roles'],
    repo: `${gh}/Zag-Eng-task5`,
  },
]

export const experience = [
  {
    role: 'Node.js Backend Track Lead',
    org: 'ZAG ENG Family',
    place: 'Student tech community',
    period: 'Dec 2026 - Present',
    status: 'Current',
    bullets: [
      'Lead the Node.js backend track with co-leads: the curriculum, the session plan and the delivery of both.',
      'Set the track structure students move through: phases, levels, milestones and the evaluation between them.',
      'Chose the stack the track is taught on: Node.js, Express, MongoDB and Postman.',
      'Write the material and run the sessions that take the cohort from HTTP basics to a working authenticated API.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Postman', 'Curriculum design'],
  },
]

export const education = {
  school: 'Zagazig University',
  faculty: 'Faculty of Computers and Information',
  degree: 'BSc, Information Technology',
  period: '2024 - 2028',
  status: 'Third year',
  coursework: [
    'Data Structures & Algorithms',
    'Databases',
    'Object-Oriented Programming (C++)',
    'Big Data (PySpark)',
    'Web Development',
  ],
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
