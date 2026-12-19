import type { Achievement, ExperienceItem, Profile, Project, SkillGroup } from '@/types/portfolio'

export const profile: Profile = {
  name: 'Tushar Agarwal',
  tagline: 'Software, thoughtfully built.',
  description: 'Computer Science student at IIIT Nagpur building full-stack applications and contributing to open source.',

  about: "I get bored pretty easily when I have nothing to do. I enjoy solving puzzles, playing around with a Rubik's Cube, and spending time at the table tennis table. I also love hanging out with friends. Basically, I like keeping myself busy, trying little challenges, and having a good time.",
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

export const projects: readonly Project[] = [
  {
    name: 'ThreadCounty',
    description: 'Full-stack textile analysis platform with fabric image uploads, thread density analysis, AI insights, and downloadable reports. Includes OCR-based care-label reading, voice search, authentication, and PWA support.',
    tags: 'REACT / NEXT.JS / TYPESCRIPT / TAILWIND CSS / FASTAPI / POSTGRESQL / SUPABASE',
    address: 'threadcounty / analysis',
    category: 'TEXTILE ANALYSIS',
    tab: 'Fabrics',
    screen: 'Fabric analysis',
    columns: ['Fabric', 'Analysis', 'Report'],
    backing: 'bg-rule/60',
    github: '',
    demo: 'https://thread-county-frontend.vercel.app/',
  },
  {
    name: 'Last Man Standing 4.0',
    description: 'Independently built and deployed a local-first game platform used by 20 teams and 80 participants across two live rounds at TantraFiesta ’26. Features no-repeat questions, 30-second timers, 22 power cards, CSV validation, and backup and restore.',
    tags: 'REACT / TYPESCRIPT / VITE / TAILWIND CSS / INDEXEDDB',
    address: 'last-man-standing / rounds',
    category: 'LOCAL-FIRST EVENT SOFTWARE',
    tab: 'Teams',
    screen: 'Live rounds',
    columns: ['Team', 'Round', 'Status'],
    backing: 'bg-accent/16',
    github: '',
    demo: 'https://lms-4-0-one.vercel.app/',
  },
  {
    name: 'Startup Street',
    description: 'Event economy and transaction platform with Google OAuth, participant wallets, a double-entry ledger, event controls, QR-based transactions, and a testing framework.',
    tags: 'REAL-TIME SYSTEMS  /  TRANSACTIONS',
    address: 'startupstreet / transactions',
    category: 'EVENT ECONOMY',
    tab: 'Events',
    screen: 'Transactions',
    columns: ['Transaction', 'Event', 'Amount'],
    backing: 'bg-rule/60',
    github: '',
    demo: '',
  },
  {
    name: 'CommerceOS',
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
    organization: 'Elevate Club, IIIT Nagpur',
    dates: '2026 – Present',
    contributions: [
      'Organized a Diwali open-source challenge that helped 15+ participants make their first GitHub pull request.',
      'Conducted a hands-on Git and GitHub session covering version control, branching, commits, pull requests, and collaborative workflows.',
    ],
  },
  {
    role: 'Web Development Lead',
    organization: 'IOTICS Club, IIIT Nagpur',
    dates: '2026 – Present',
    contributions: ['Leading web development initiatives and contributing to the development and improvement of the club’s web projects.'],
  },
  {
    role: 'Open Source Contributor',
    organization: 'GirlScript Summer of Code (GSSoC)',
    dates: '2026',
    contributions: [
      'Contributed to two open-source projects with 15+ merged pull requests.',
      'Collaborated with maintainers to implement features, resolve issues, and improve project functionality.',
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

export const achievements: readonly Achievement[] = [
  { title: 'Hacktoberfest Hack Day Nagpur', description: 'Winner — organized by GDG Cloud Nagpur at IIM Nagpur.' },
  { title: 'Innohacks 4.0', description: 'Best Use of Gen AI track winner — KIET, Ghaziabad.' },
  { title: 'CodeRush 2.0', description: 'First runner-up — YCCE Nagpur.' },
  { title: 'Insomnia · AXIS 2026', description: 'Top 10 in a 24-hour hackathon at VNIT Nagpur.' },
  { title: 'LeetCode', description: 'Solved 800+ Data Structures and Algorithms problems.' },
  { title: 'CodeChef', description: '2-star rating; maximum rating of 1464.' },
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
