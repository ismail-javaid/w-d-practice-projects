export const profile = {
  name: 'Ismail Javaid',
  age: 18,
  role: 'Front-End Developer',
  profession: 'Student & Front-End Developer',
  email: 'IsmailArain4578@gmail.com',
  emailHref: 'mailto:IsmailArain4578@gmail.com',
  phone: '03091239362',
  whatsapp: 'https://wa.me/923091239362',
  github: 'https://github.com/ismail-javaid',
  linkedin: 'https://www.linkedin.com/in/ismail-javaid',
  cv: '/cv/Ismail-Javaid-CV.pdf',
  photo: '/ismail.jpg',
}

export const about = [
  'I am a student and Front-End Developer passionate about creating modern and user-friendly websites.',
  'I have learned frontend development using HTML, CSS, JavaScript, and Tailwind CSS. I am also learning React and Next.js to improve my frontend development skills.',
  'Alongside frontend development, I have started learning backend development. I have basic knowledge of Node.js, Express.js, Redis, and databases, and I am continuously improving my understanding of backend technologies.',
  'I am currently looking for a Front-End Development Internship where I can apply my skills, gain practical industry experience, work on real-world projects, and continue growing as a developer.',
]

export const facts = [
  { label: 'Age', value: '18' },
  { label: 'Primary Focus', value: 'HTML5, CSS3, JavaScript, Tailwind CSS' },
  { label: 'Learning', value: 'React.js, Next.js & Back-End (Node.js, Express.js, Redis, SQL/MySQL)' },
  { label: 'Design', value: 'Figma & Basic UI/UX Design' },
  { label: 'Career Goal', value: 'Front-End Development Internship' },
]

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    badge: 'Primary Strength',
    description: 'Core focus area for building responsive, interactive user interfaces.',
    items: [
      { name: 'HTML5', icon: 'html', note: 'Semantic structure and accessibility' },
      { name: 'CSS3', icon: 'css', note: 'Responsive layouts, Flexbox, Grid & media queries' },
      { name: 'JavaScript', icon: 'js', note: 'Interactive DOM logic, events & API integration' },
      { name: 'Tailwind CSS', icon: 'tailwind', note: 'Modern utility-first styling and spacing' },
      { name: 'React.js', icon: 'react', note: 'Component-driven UIs and state', status: 'Learning' },
      { name: 'Next.js', icon: 'nextjs', note: 'React framework fundamentals', status: 'Learning' },
    ],
  },
  {
    id: 'vcs',
    title: 'Version Control',
    badge: 'Workflow',
    description: 'Tracking changes cleanly and managing repositories.',
    items: [
      { name: 'Git', icon: 'git', note: 'Commit history, branching & local workflow' },
      { name: 'GitHub', icon: 'github', note: 'Remote repositories and project hosting' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    badge: 'Basic · In Progress',
    description: 'Foundational knowledge currently being learned alongside frontend.',
    items: [
      { name: 'Node.js', icon: 'node', note: 'Server-side JavaScript basics', status: 'Basic · Learning' },
      { name: 'Express.js', icon: 'server', note: 'Basic routing and API fundamentals', status: 'Basic · Learning' },
      { name: 'Redis', icon: 'layers', note: 'Introductory caching concepts (currently learning)', status: 'Basic · Learning' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    badge: 'Basic · In Progress',
    description: 'Developing foundational understanding of relational data.',
    items: [
      { name: 'SQL', icon: 'database', note: 'Core queries, filtering & table basics', status: 'Basic · Learning' },
      { name: 'MySQL', icon: 'database', note: 'Relational database basics', status: 'Basic · Learning' },
    ],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    badge: 'Design',
    description: 'Designing user flows, prototypes, and case studies before coding.',
    items: [
      { name: 'Figma', icon: 'figma', note: 'Interactive prototypes and case studies' },
      { name: 'Basic UI/UX Design', icon: 'ux', note: 'Wireframes, layout hierarchy & user journeys' },
    ],
  },
]

export const learning = [
  {
    name: 'React.js & Next.js',
    icon: 'react',
    status: 'Actively Learning',
    tags: ['React.js', 'Next.js', 'Component Architecture'],
    note: 'Building on my HTML, CSS, JavaScript, and Tailwind CSS foundation by learning React.js and Next.js for modern web applications.',
  },
  {
    name: 'Back-End & Databases',
    icon: 'server',
    status: 'Basic · In Progress',
    tags: ['Node.js', 'Express.js', 'Redis', 'SQL', 'MySQL'],
    note: 'Continuously improving my foundational understanding of Node.js, Express.js, Redis, SQL, and MySQL while staying focused on Front-End Development.',
  },
]

export const roles = ['Front-End Developer', 'Student & Front-End Developer', 'Learning React & Next.js']

export const projects = [
  {
    id: 'spotify',
    title: 'Spotify Clone',
    description:
      'A Spotify-inspired interactive music player built using HTML, CSS, and JavaScript. Includes music playback functionality, song listings, play and pause controls, previous and next track navigation, seekbar functionality, and a custom music player interface.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://ismail-spotifyclone.vercel.app',
    github: 'https://github.com/ismail-javaid/w-d-practice-projects/tree/main/spotify%20clone',
    cta: 'Live Demo',
    kind: 'code',
    cover: 'spotify',
    featured: true,
  },
  {
    id: 'netflix',
    title: 'Netflix Clone',
    description:
      'A Netflix-inspired frontend website created using HTML and CSS. Implemented CSS media queries to make the website responsive and compatible with mobile screen sizes.',
    tech: ['HTML', 'CSS'],
    highlight: 'Responsive Design',
    live: 'https://ismail-netflix-clone.vercel.app',
    github:
      'https://github.com/ismail-javaid/w-d-practice-projects/tree/main/pj4%20netflix%20clone',
    cta: 'Live Demo',
    kind: 'code',
    cover: 'netflix',
  },
  {
    id: 'currency',
    title: 'Currency Exchanger',
    description:
      'An interactive currency exchanger built using HTML, CSS, and JavaScript. Uses an API to retrieve currency information and allows users to convert currencies through an interactive interface.',
    tech: ['HTML', 'CSS', 'JavaScript', 'API Integration'],
    live: 'https://pj5-currency-exchanger.vercel.app',
    github:
      'https://github.com/ismail-javaid/w-d-practice-projects/tree/main/pj5%20currency%20exchanger',
    cta: 'Live Demo',
    kind: 'code',
    cover: 'currency',
  },
]

export const designStudies = [
  {
    id: 'classe',
    title: 'Classe — Fashion E-Commerce UI/UX Design',
    description:
      'Classe is a fashion e-commerce UI/UX design concept for Men, Women, and Kids.\n\nThe design focuses on a modern shopping experience with product browsing, cart management, checkout, Cash on Delivery payment, order details, and order tracking.',
    tech: ['Figma'],
    live: 'https://www.figma.com/proto/FcoToF4JSeO9TXa5eGn3n5/Untitled?node-id=6-7&t=algYsWsmEgi3I2OC-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=17%3A2&show-proto-sidebar=1',
    github: null,
    cta: 'View Prototype',
    kind: 'design',
    cover: 'classe',
  },
  {
    id: 'classe-study',
    title: 'Classe — UX Case Study',
    description:
      'A UX case study presentation for my Classe fashion e-commerce design project.',
    tech: ['Figma'],
    live: 'https://www.figma.com/proto/FcoToF4JSeO9TXa5eGn3n5/Untitled?node-id=533-344&t=0RNQXUCwWeQnetRI-1&scaling=contain&content-scaling=fixed&page-id=437%3A198',
    github: null,
    cta: 'View Case Study',
    kind: 'design',
    cover: 'study',
  },
]

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'design', label: 'UI/UX' },
]

export function filterWork(id) {
  if (id === 'frontend') return projects
  if (id === 'javascript') return projects.filter((item) => item.tech.includes('JavaScript'))
  if (id === 'design') return designStudies
  return [...projects, ...designStudies]
}

export const education = {
  qualification: 'Intermediate Completed',
  institute: 'Government Degree Boys College',
}

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#design', label: 'UI/UX' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]
