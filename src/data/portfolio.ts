import type { DetailSectionData, ExperienceItem, Profile, Project } from '@/types/portfolio'

export const profile: Profile = {
  name: 'Tushar Agarwal',
  tagline: 'Building reliable software and scalable backend systems.',
  description: 'Computer Science student at IIIT Nagpur building full-stack applications and contributing to open source.',

  about: 'I’m studying Computer Science and Engineering at IIIT Nagpur. My work spans full-stack applications, local-first event software, and open-source contributions. Alongside building projects, I lead open-source activities at Elevate Club and web development initiatives at IOTICS Club.',
  resume: '/documents/myresume.pdf',
  github: 'https://github.com/tushar-313',
  linkedin: 'https://www.linkedin.com/in/tushar-agarwal-205b01374/',
  email: 'tusharr9012@gmail.com',
}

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

export const detailSections: readonly DetailSectionData[] = [
  {
    title: 'Technical skills',
    rows: [
      ['Languages', 'C, C++, Python, JavaScript, SQL'],
      ['Frontend', 'HTML, CSS, React, Tailwind CSS'],
      ['Backend', 'Node.js, Express.js, REST APIs, JWT, Socket.IO'],
      ['Databases', 'MongoDB, PostgreSQL'],
      ['Tools', 'Git, GitHub, Postman, Docker'],
    ],
  },
  {
    title: 'Achievements',
    rows: [
      ['Hacktoberfest Hack Day Nagpur', 'Winner — organized by GDG Cloud Nagpur at IIM Nagpur.'],
      ['Innohacks 4.0', 'Best Use of Gen AI track winner — KIET, Ghaziabad.'],
      ['CodeRush 2.0', 'First runner-up — YCCE Nagpur.'],
      ['Insomnia · AXIS 2026', 'Top 10 in a 24-hour hackathon at VNIT Nagpur.'],
      ['LeetCode', 'Solved 800+ Data Structures and Algorithms problems.'],
      ['CodeChef', '2-star rating; maximum rating of 1464.'],
    ],
  },
  {
    title: 'Education',
    rows: [
      ['IIIT Nagpur', 'B.Tech in Computer Science and Engineering · 2025 – Present · CGPA: 10.0/10'],
      ['Bishop Johnson School and College', 'Prayagraj · Class XII (ISC): 95%'],
    ],
  },
]
