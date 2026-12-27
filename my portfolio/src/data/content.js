export const profile = {
  name: 'Ismail Javaid',
  age: 18,
  role: 'Web Developer',
  profession: 'Student & Web Developer',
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
  'I am a student and Web Developer, focused on building clear and usable websites.',
  'I have learned HTML, CSS, JavaScript, and Tailwind CSS. I am learning React.js and Next.js, and I am also learning backend development with Node.js and Express.js.',
  'I have started working with MongoDB using the native MongoDB Node.js driver, and I am exploring the MERN stack. I also have basic UI/UX design knowledge and use Figma for simple interface work.',
  'I am interested in web development opportunities and internships where I can apply what I know, learn from real projects, and keep growing as a developer.',
]

export const facts = [
  { label: 'Age', value: '18' },
  { label: 'Core Skills', value: 'HTML5, CSS3, JavaScript, Tailwind CSS' },
  { label: 'Learning', value: 'React.js, Next.js, Node.js, Express.js, MongoDB, and the MERN stack' },
  { label: 'Databases', value: 'MongoDB (learning), SQL and MySQL (basic knowledge)' },
  { label: 'Design', value: 'Figma and basic UI/UX design' },
  { label: 'Career Goal', value: 'Web Development Internship' },
]

export const skillCategories = [
  {
    id: 'web',
    title: 'Web Development',
    badge: 'Core Skills',
    description: 'The foundation I use to build responsive websites, with React.js and Next.js still in progress.',
    items: [
      { name: 'HTML5', icon: 'html', note: 'Semantic structure and accessibility', status: 'Core Skills' },
      { name: 'CSS3', icon: 'css', note: 'Responsive layouts, Flexbox, Grid, and media queries', status: 'Core Skills' },
      { name: 'JavaScript', icon: 'js', note: 'Interactive DOM logic, events, and API integration', status: 'Core Skills' },
      { name: 'Tailwind CSS', icon: 'tailwind', note: 'Utility-first styling and spacing', status: 'Core Skills' },
      { name: 'React.js', icon: 'react', note: 'Component-driven interfaces and state', status: 'Learning' },
      { name: 'Next.js', icon: 'nextjs', note: 'React framework fundamentals', status: 'Learning' },
    ],
  },
  {
    id: 'mern',
    title: 'MERN Stack',
    badge: 'In Progress',
    description: 'I am learning these four technologies together. This is not professional MERN experience.',
    items: [
      { name: 'MongoDB', icon: 'mongo', note: 'Started with the native MongoDB Node.js driver', status: 'Learning' },
      { name: 'Express.js', icon: 'express', note: 'Routing and API fundamentals', status: 'Learning' },
      { name: 'React.js', icon: 'react', note: 'The interface layer of the stack', status: 'Learning' },
      { name: 'Node.js', icon: 'node', note: 'JavaScript runtime for the server side', status: 'Learning' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    badge: 'Learning',
    description: 'Server-side JavaScript I am studying alongside web development.',
    items: [
      { name: 'Node.js', icon: 'node', note: 'Server-side JavaScript basics', status: 'Learning' },
      { name: 'Express.js', icon: 'express', note: 'Basic routing and API fundamentals', status: 'Learning' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    badge: 'In Progress',
    description: 'MongoDB is what I am practicing now. SQL and MySQL are basic knowledge.',
    items: [
      { name: 'MongoDB', icon: 'mongo', note: 'Native MongoDB Node.js driver', status: 'Learning' },
      { name: 'SQL', icon: 'database', note: 'Core queries, filtering, and table basics', status: 'Basic Knowledge' },
      { name: 'MySQL', icon: 'database', note: 'Relational database basics', status: 'Basic Knowledge' },
    ],
  },
  {
    id: 'vcs',
    title: 'Version Control',
    badge: 'Core Skills',
    description: 'Tracking changes and keeping project work on GitHub.',
    items: [
      { name: 'Git', icon: 'git', note: 'Commit history, branching, and local workflow', status: 'Core Skills' },
      { name: 'GitHub', icon: 'github', note: 'Remote repositories and project hosting', status: 'Core Skills' },
    ],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    badge: 'Basic Knowledge',
    description: 'Simple interface work in Figma, kept separate from coded web projects.',
    items: [
      { name: 'Figma', icon: 'figma', note: 'Prototypes and a case-study presentation', status: 'Basic Knowledge' },
      { name: 'Basic UI/UX Design', icon: 'ux', note: 'Wireframes, layout hierarchy, and user journeys', status: 'Basic Knowledge' },
    ],
  },
]

export const learning = [
  {
    name: 'React.js & Next.js',
    icon: 'react',
    status: 'Learning',
    tags: ['React.js', 'Next.js'],
    note: 'Building on HTML, CSS, JavaScript, and Tailwind CSS by learning React.js and Next.js.',
  },
  {
    name: 'Node.js & Express.js',
    icon: 'server',
    status: 'Learning',
    tags: ['Node.js', 'Express.js'],
    note: 'Learning backend development with Node.js and Express.js, including basic routing and APIs.',
  },
  {
    name: 'MongoDB & MERN',
    icon: 'database',
    status: 'In Progress',
    tags: ['MongoDB', 'MERN Stack'],
    note: 'I have started MongoDB with the native Node.js driver and I am exploring how it fits with Express.js, React.js, and Node.js.',
  },
]

export const roles = ['Web Developer', 'Student & Web Developer', 'MERN Stack Developer — Learning']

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
      'A Netflix-inspired website created using HTML and CSS. Implemented CSS media queries to make the website responsive and compatible with mobile screen sizes.',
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
  { id: 'web', label: 'Web' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'design', label: 'UI/UX' },
]

export function filterWork(id) {
  if (id === 'web') return projects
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
