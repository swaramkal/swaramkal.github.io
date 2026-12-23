export const profile = {
  name: 'Kintali Swaramkal',
  firstName: 'Kintali',
  lastName: 'Swaramkal',
  monogram: 'KS',
  role: 'BCA undergraduate',
  headline: 'Aspiring software developer',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  locationShort: 'Visakhapatnam, India',
  email: 'swaramkalkintali@gmail.com',
  phone: '+91 98850 59321',
  phoneHref: 'tel:+919885059321',
  github: 'https://github.com/swaramkal',
  linkedin: 'https://www.linkedin.com/in/swaramkal-kintali',
  instagram: 'https://www.instagram.com/swaram888',
  instagramHandle: '@swaram888',
  siteUrl: 'https://swaramkal.github.io/',
  // Existing Formspree endpoint reused from the previous version of the site.
  formEndpoint: 'https://formspree.io/f/mkjjeypa',
  // Drop a portrait at public/photo.jpg and set this to '/photo.jpg' to replace the monogram plate.
  photo: '',
} as const

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const

export const heroTagline = ['BCA Undergraduate', 'Aspiring Software Developer'] as const

export const footerLinks = [
  { label: 'Email', href: `mailto:${profile.email}`, external: false },
  { label: 'GitHub', href: profile.github, external: true },
  { label: 'LinkedIn', href: profile.linkedin, external: true },
  { label: 'Instagram', href: profile.instagram, external: true },
] as const

export const tickerItems = [
  'Software development',
  'Web development',
  'Computer networking',
  'Database management',
  'Artificial intelligence',
  'Application development',
  'Emerging technologies',
] as const

export const profileFacts = [
  { label: 'Location', value: 'Visakhapatnam', detail: 'Andhra Pradesh, India' },
  { label: 'Education', value: 'BCA · 2025 – Present', detail: 'Vaishnavi College' },
  { label: 'Focus', value: 'Software development', detail: 'Web · databases · networks' },
  { label: 'Languages', value: 'English · Telugu', detail: 'Communication & collaboration' },
] as const

export const aboutStats = [
  { value: '03', label: 'Concept projects', detail: 'Designed end to end' },
  { value: '08', label: 'Languages & tools', detail: 'In regular practice' },
  { value: '01', label: 'Degree in progress', detail: 'BCA, 2025 – present' },
] as const

export type ProjectPreviewKind = 'bridge' | 'taxi' | 'web'

export type Project = {
  id: string
  index: string
  title: string
  kind: string
  status: string
  summary: string
  preview: ProjectPreviewKind
  approach: string[]
  idea: string
  problem: string
  mapped: string[]
  outcome: string
  link?: string
}

export const projects: Project[] = [
  {
    id: 'hire-bridge',
    index: '01',
    title: 'Hire Bridge',
    kind: 'Product concept',
    status: 'Concept design',
    summary:
      'A hiring platform concept that brings job seekers and employers into one clear, guided flow.',
    preview: 'bridge',
    approach: ['Product design', 'User flows', 'Data planning'],
    idea: 'A technology-based project focused on connecting job seekers with employers — helping people discover opportunities and improving how hiring happens.',
    problem:
      'Job hunting is scattered. Seekers juggle listings across many places, while smaller employers struggle to reach the right candidates clearly. Hire Bridge explores one shared space for both sides of the table.',
    mapped: [
      'The two-sided flow: seeker profile → discovery → application, and employer profile → listing → shortlist',
      'A matching concept and the screen-by-screen structure of the product',
      'An initial data model covering users, roles, listings and applications',
    ],
    outcome:
      'A complete concept — problem definition, user flows and a starting schema — ready to be built as a working web application.',
  },
  {
    id: 'mana-taxi',
    index: '02',
    title: 'Mana Taxi Service',
    kind: 'Full web app concept',
    status: 'Concept design',
    summary:
      'A cab-booking web app covering customer booking, an admin dashboard, driver login and driver-side booking acceptance.',
    preview: 'taxi',
    approach: ['Web app concept', 'Role-based flows', 'Booking management'],
    idea: 'A full web application concept for a local cab service — bringing the customer, the driver and the administrator into one system.',
    problem:
      'Small cab operators often coordinate rides manually. Mana Taxi explores how booking, driver assignment and day-to-day management can live in a single web flow.',
    mapped: [
      'Customer flow: choose a ride, confirm a booking and follow its status',
      'Driver flow: secure login, a view of incoming bookings and one-tap acceptance',
      'Admin dashboard: bookings, drivers and ride records in one place',
    ],
    outcome:
      'A three-role system mapped end to end. The natural next step is building the booking logic and the dashboard interface.',
  },
  {
    id: 'web-practice',
    index: '03',
    title: 'Web Development Practice',
    kind: 'Practice & experiments',
    status: 'Ongoing',
    summary:
      'A growing set of small websites and interface experiments built while learning HTML, structure and layout.',
    preview: 'web',
    approach: ['HTML', 'Page structure', 'Layout'],
    idea: 'Hands-on practice: building and rebuilding web pages to understand how real interfaces are structured.',
    problem:
      'The best way to learn the web is to build on it. These experiments turn coursework into muscle memory — markup, layout and small interactive pieces.',
    mapped: [
      'Semantic HTML pages written from scratch',
      'Recreating layouts to practise structure and spacing',
      'Small interactive components added piece by piece',
    ],
    outcome:
      'A steady stream of small builds — and the confidence to keep going deeper into web development.',
    link: profile.github,
  },
]

export const toolkit = [
  { label: 'Programming', items: ['C', 'C++', 'Java', 'Python (learning)'] },
  { label: 'Web development', items: ['HTML', 'Basic web development'] },
  { label: 'Database', items: ['MySQL'] },
  { label: 'Computer networking', items: ['OSI model', 'TCP/IP', 'Computer networks', 'Cisco Packet Tracer'] },
  { label: 'Operating systems', items: ['Linux', 'Windows'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Canva'] },
  { label: 'Emerging technology', items: ['Artificial intelligence', 'AI tools'] },
] as const

export const waysOfWorking = [
  'Problem solving',
  'Quick learning',
  'Communication',
  'Teamwork',
  'Adaptability',
  'Creativity',
  'Self-learning',
  'Time management',
] as const

export const interests = [
  'Software development',
  'Web development',
  'Computer networking',
  'Database management',
  'Artificial intelligence',
  'Application development',
  'Emerging technologies',
] as const

export const education = [
  {
    period: '2025 — Present',
    status: 'Current',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Vaishnavi College',
    note: 'Building foundations in programming, databases, computer networks and web development.',
  },
  {
    period: '2023 — 2025',
    status: '',
    title: 'Intermediate / 12th standard',
    institution: 'Dr. Lankapalli Bullayya College',
    note: '',
  },
  {
    period: '2022 — 2023',
    status: '',
    title: '10th standard',
    institution: 'Ravindra Bharathi School',
    note: '',
  },
] as const

export const currently = [
  'Studying BCA at Vaishnavi College',
  'Practising Python alongside C, C++ and Java',
  'Exploring networking with Cisco Packet Tracer',
  'Turning concept projects into working web apps',
] as const
