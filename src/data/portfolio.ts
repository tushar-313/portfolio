import type { AchievementGroup, ExperienceItem, Profile, Project, SkillGroup } from '@/types/portfolio'

export const profile: Profile = {
  name: 'Tushar Agarwal',
  tagline: 'Software, thoughtfully built.',
  description: 'Computer Science student at IIIT Nagpur building products, solving problems, and contributing to open source.',

  about: "I like having something to figure out, whether it's a puzzle, a Rubik's Cube, or a new challenge at the table tennis table. I also love hanging out with friends. Basically, I like keeping myself busy, trying little challenges, and having a good time.",
  resume: '/documents/myresume.pdf',
  github: 'https://github.com/tushar-313',
  linkedin: 'https://www.linkedin.com/in/tushar-agarwal-205b01374/',
  email: 'tusharr9012@gmail.com',
}

export const technicalSide = {
  description: "I spend a good amount of time solving DSA problems and practising competitive programming. Apart from that, I enjoy working on backend and full-stack projects, understanding how things work behind the scenes, and trying out new ideas. I'm also interested in generative AI and agentic systems and enjoy exploring what I can build with them. There's always something new to learn, and I rarely run out of things I want to try.",
  profiles: [
    { platform: 'github', label: 'GitHub', href: profile.github },
    { platform: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/tushar_313/' },
    { platform: 'codechef', label: 'CodeChef', href: 'https://www.codechef.com/users/tushar_a11' },
    { platform: 'codeforces', label: 'Codeforces', href: 'https://codeforces.com/profile/agrwl31' },
  ],
} as const

// Ownership and event usage are confirmed by Tushar. Source review: December 2026.
// Startup Street is not publicly accessible; retain its supplied URL in the audit,
// and omit the broken public link until the repository becomes accessible.
export const projects: readonly Project[] = [
  {
    name: 'Startup Street',
    collection: 'independent',
    status: 'Building',
    category: 'EVENT ECONOMY · BACKEND ENGINEERING',
    context: 'Independently built · E-Summit, IIIT Nagpur',
    description: 'An event economy platform for E-Summit at IIIT Nagpur with Google OAuth, participant wallets, and QR transactions—backed by a PostgreSQL double-entry ledger with immutable postings.',
    tags: 'Next.js / TypeScript / Tailwind CSS / Node.js / Express.js / PostgreSQL',
    highlights: [
      { title: 'Ledger-led accounting', description: 'PostgreSQL-backed double-entry ledger with immutable transaction postings and database-controlled wallet balances.' },
      { title: 'Identity and participant wallets', description: 'Google OAuth authentication connects participants to their wallets and transaction workflows.' },
      { title: 'Built for event operations', description: 'QR-based transactions and administrative controls support the event economy.' },
    ],
    github: '',
    demo: '',
  },
  {
    name: 'ThreadCounty',
    collection: 'independent',
    category: 'TEXTILE ANALYSIS PROTOTYPE',
    context: 'Independently built · Solo hackathon',
    description: 'A solo hackathon textile-analysis prototype combining authenticated Supabase uploads, browser-based OCR, voice search, and downloadable reports. Analysis values are simulated, not validated measurements.',
    tags: 'React / Next.js / TypeScript / Tailwind CSS / FastAPI / PostgreSQL / Supabase',
    highlights: [
      { title: 'Image-to-report workflow', description: 'Authenticated image uploads, file validation, storage limits, and downloadable reports backed by Supabase.' },
      { title: 'Browser-based tools', description: 'Tesseract.js reads care-label text; browser speech recognition supports voice search through upload history.' },
      { title: 'Full-stack prototype', description: 'Next.js and FastAPI connect authentication, report records, and a PWA-enabled frontend.' },
    ],
    note: 'Analysis results are simulated: thread-density values and insights are generated from mock data, not validated textile measurements.',
    github: 'https://github.com/tushar-313/ThreadCounty',
    demo: 'https://thread-county-frontend.vercel.app/',
  },
  {
    name: 'CSES Enhanced',
    collection: 'independent',
    category: 'DEVELOPER TOOLS · BROWSER EXTENSION',
    context: 'Independently built · Local-first extension',
    description: 'A local-first browser extension adding a split-screen CodeMirror 6 workspace, problem search, and bookmarks to CSES, with IndexedDB draft version history and native submissions.',
    tags: 'React / TypeScript / Vite / Tailwind CSS / CodeMirror 6 / Browser APIs / IndexedDB',
    highlights: [
      { title: 'One coding workspace', description: 'CodeMirror 6, a split-screen problem view, and the native CSES submission workflow.' },
      { title: 'Drafts stay on your device', description: 'IndexedDB stores per-problem drafts and rolling version history.' },
      { title: 'Tools for deliberate practice', description: 'Problem search, bookmarks, and progress tools help organise a local-first solving workflow.' },
    ],
    image: { src: '/images/projects/cses-workspace.jpg', alt: 'CSES Enhanced showing the Number Spiral problem beside its CodeMirror editor.', caption: 'Actual extension · Split-screen coding workspace', width: 1024, height: 617 },
    github: 'https://github.com/tushar-313/CSES-extension',
    release: 'https://github.com/tushar-313/CSES-extension/releases/latest',
    demo: '',
  },
  {
    name: 'Last Man Standing 4.0',
    collection: 'independent',
    category: 'LOCAL-FIRST EVENT SOFTWARE',
    context: 'Independently built · Used at TantraFiesta ’26',
    description: 'Event-control software used by 20 teams at TantraFiesta ’26, combining timed rounds and power cards with IndexedDB persistence, question deduplication, and validated backup/restore.',
    tags: 'React / TypeScript / Vite / Tailwind CSS / IndexedDB',
    highlights: [
      { title: 'Controlled game progression', description: 'Timed rounds, question deduplication, and organiser-controlled power-card mechanics.' },
      { title: 'Recoverable local sessions', description: 'IndexedDB preserves game state across reloads without a cloud game server.' },
      { title: 'Validated backup and restore', description: 'Exportable game backups are checked before import to reject malformed or corrupted data.' },
    ],
    image: { src: '/images/projects/lms-dashboard.webp', alt: 'Last Man Standing 4.0 live question screen with active team and round timer.', caption: 'Actual application · Live question view', width: 1440, height: 1000 },
    github: 'https://github.com/tushar-313/LMS_4.0',
    demo: 'https://lms-4-0-one.vercel.app/',
  },
  {
    name: 'FleetTrack — Team Flux',
    collection: 'collaborative',
    category: 'TEAM HACKATHON · HACKSAGON',
    description: 'Fleet and logistics prototype with tenant-scoped records and Socket.IO updates for simulated vehicle movement.',
    contribution: 'Contributed to the backend user model and frontend interface.',
    tags: 'React / Express.js / MongoDB / Socket.IO',
    github: 'https://github.com/tushar-313/Hacksagon_FleetTrack_TeamFlux',
    demo: 'https://fleettrack202.netlify.app/',
  },
  {
    name: 'InterviewIQ',
    collection: 'unlisted',
    category: 'TEAM HACKATHON',
    description: 'Interview-practice prototype with AI conversation, résumé analysis, and speech-transcription endpoints.',
    contribution: 'Contributed PDF résumé parsing with pypdf.',
    tags: 'React / Vite / FastAPI / Supabase / Groq',
    github: 'https://github.com/tushar-313/InterviewIQ',
    demo: '',
  },
  {
    name: '3D ULPIN',
    collection: 'collaborative',
    category: 'TEAM PROJECT · SMART INDIA HACKATHON',
    description: 'A 3D property-identification prototype for mapping vertically stacked units, storing parcel records, and checking spatial relationships.',
    contribution: 'Team member · Smart India Hackathon.',
    tags: 'Python / FastAPI / SQLite / Plotly / Shapely',
    github: 'https://github.com/tushar-313/3D_ULPIN_SIH',
    demo: 'https://threed-ulpin-cadastre-vpus.onrender.com/app',
    demoLabel: 'Visit Site',
  },
  {
    name: 'TantraFiesta',
    collection: 'collaborative',
    category: 'OFFICIAL COLLEGE FEST WEBSITE',
    description: "A full-stack platform for IIIT Nagpur's annual technical festival, built with Next.js and Express, backed by PostgreSQL and deployed on a VPS.",
    contribution: 'Full Stack Developer · Website team.',
    tags: 'Next.js / Express.js / Node.js / PostgreSQL',
    github: '',
    demo: 'https://www.tantrafiesta.in/',
  },
  {
    name: 'CommerceOS',
    collection: 'unlisted',
    description: 'Under development — a SaaS storefront and order management platform.',
    tags: 'SAAS  /  STOREFRONT SYSTEMS',
    address: 'commerceos / orders',
    category: 'STORE MANAGEMENT',
    tab: 'Storefront',
    screen: 'Orders',
    columns: ['Order', 'Customer', 'Total'],
    backing: 'bg-accent/16',
    github: '',
    demo: '',
  },
]

export const experience: readonly ExperienceItem[] = [
  {
    role: 'Open Source Lead',
    organization: 'Elevate Club',
    contributions: [
      'Organised a Diwali open-source challenge that helped 15+ participants make their first GitHub pull request.',
      'Conducted a hands-on Git and GitHub workshop.',
    ],
  },
  {
    role: 'Co-Lead, Website Team',
    organization: 'E-Summit · IIIT Nagpur',
    contributions: [
      'Contributed to the development of the E-Summit website.',
      "Independently built Startup Street, the event's points and transaction management platform.",
    ],
  },
  {
    role: 'Open Source Contributor',
    organization: 'GSSoC · SWoC · Independent Projects',
    contributions: [
      'Contributed 20+ merged pull requests across multiple open-source repositories.',
      'Participated in structured open-source programs and contributed independently to community projects.',
    ],
  },
  {
    role: 'Student Representative Coordinator (SRC)',
    organization: 'College Event Website Teams · IIIT Nagpur',
    contributions: [
      'Contributed to website development for TantraFiesta, Abhivyakti and other college events.',
      'Worked across frontend, backend and other development tasks to deliver event websites.',
    ],
  },
]

export const skills: readonly SkillGroup[] = [
  { category: 'Languages', items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { category: 'Frontend Development', items: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS'] },
  { category: 'Backend Development', items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'] },
  { category: 'Databases & ORM', items: ['PostgreSQL', 'MongoDB', 'Prisma'] },
  { category: 'Tools & Infrastructure', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman'] },
]

export const achievementGroups: readonly AchievementGroup[] = [
  {
    label: 'COMPETITIONS & HACKATHONS',
    items: [
      {
        title: 'Hacktoberfest Hack Day',
        highlight: 'Winner',
        detail: 'Organised by GDG Cloud Nagpur at IIM Nagpur.',
      },
      {
        title: 'InnoHacks 4.0',
        highlight: 'Winner',
        detail: 'Best Use of Gen AI Track · KIET, Ghaziabad',
      },
      {
        title: 'CodeRush 2.0',
        highlight: 'First Runner-up',
        detail: 'YCCE Nagpur.',
      },
    ],
  },
  {
    label: 'ACADEMIC & TECHNICAL',
    items: [
      {
        title: 'Academic Excellence',
        highlight: '10.0 SGPA · Semesters 1 & 2',
      },
      {
        title: 'LeetCode',
        highlight: '800+ Data Structures and Algorithms problems solved',
      },
      {
        title: 'CodeChef',
        highlight: '2-star rating · Max rating: 1464',
      },
    ],
  },
]

export const education = [
  {
    institution: 'IIIT Nagpur',
    qualification: 'B.Tech in Computer Science and Engineering',
    location: 'Nagpur, India',
    period: '2025 – Present',
    level: 'UNDERGRADUATE',
    result: '9.97',
    resultLabel: 'CGPA',
  },
  {
    institution: 'Bishop Johnson School and College',
    qualification: 'Class XII · ISC',
    location: 'Prayagraj, India',
    level: 'HIGHER SECONDARY',
    result: '95%',
    resultLabel: 'CLASS XII',
  },
] as const
