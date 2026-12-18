import dashboardSdaeImg from '../assets/foto/Dashboard SDAE.png'
import sipekatImg from '../assets/foto/sipekat.png'
import nexgenImg from '../assets/foto/NexGen.png'
import comingSoonImg from '../assets/foto/comingsoon.jpg'
import alibaba1Img from '../assets/foto/ALIBABA 1.jpg'
import alibaba2Img from '../assets/foto/ALIBABA 2.png'
import alibabaCeremonyImg from '../assets/foto/Alibabaceremony.png'
import ldkmImg from '../assets/foto/Ginartriadi Affandi LDKM.png'
import technoSparkImg from '../assets/foto/Ginartriadi Affandi Techno Spark.jpg'
import damcImg from '../assets/foto/damcginar.png'
import certAlibabaImg from '../assets/foto/Certificate_GINARTRIADI AFFANDI.jpg'
import certOracleImg from '../assets/foto/oracle.png'
import delunaVideo from '../assets/video/Deluna Compress.mp4'
import nexgenVideo from '../assets/video/Showreel Nexgen.mov'

export const THEME = {
  colors: {
    paper: '#f7f5f0',
    surface: '#eeebe3',
    ink: '#141413',
    inkSecondary: '#4a4843',
    inkMuted: '#858178',
    accent: '#141413',
    accentLight: '#f7f5f0',
    border: 'rgba(20, 20, 19, 0.12)',
    borderStrong: 'rgba(20, 20, 19, 0.28)',
  },
  transitions: {
    smooth: [0.16, 1, 0.3, 1],
  },
}

export const DEFAULT_PROFILE = {
  firstName: 'Ginartriadi',
  lastName: 'Affandi',
  tagline: '00 / Final-Year Information Systems Student | Fullstack Developer & UI/UX Designer',
  location: 'Karawang, West Java — (+62) 896-2562-8401',
  bio: 'Final-year Information Systems undergraduate at Horizon University Indonesia specializing in Fullstack Web Development and UI/UX Design. Experienced in leading end-to-end software projects from requirement analysis and Figma prototyping to deployment using PHP, Laravel, React.js, and MySQL.',
  photoUrl: '/profile.jpg',
  photoCaptionLeft: 'Fig. 01 — Portrait',
  photoCaptionRight: 'Bachelor of Information Systems',
  githubUrl: 'https://ginartriadi.vercel.app',
  linkedinUrl: 'https://ginartriadi.vercel.app',
  emailUrl: 'mailto:ginartri@gmail.com',
  footerNote: 'Ginartriadi Affandi — Karawang, West Java • ginartri@gmail.com',
}

export const DEFAULT_EDUCATION = [
  {
    id: 1,
    institution: 'Horizon University Indonesia',
    level: '2023 – PRESENT',
    degree: 'Bachelor of Information Systems',
    description: 'Relevant Courses: Web Programming, System Analysis & Design, Database Management.',
  },
]

export const NAV_ITEMS = [
  { label: 'Work', target: 'projects' },
  { label: 'Background', target: 'education' },
  { label: 'Stack', target: 'tech-stack' },
  { label: 'Activities', target: 'volunteers' },
  { label: 'Contact', target: 'contact' },
]

export const TECH_STACK = [
  { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Lua', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/lua/lua-original.svg' },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
  { name: 'CodeIgniter 3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg' },
  { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'NestJS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Prisma ORM', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Trello', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg' },
  { name: 'Canva', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
]

export const SHOWCASE_PROJECTS = [
  {
    id: 1,
    index: '01',
    title: 'Roblox Metaverse Campus',
    category: 'Metaverse Developer',
    status: 'Virtual 3D Campus',
    desc: 'Built an interactive 3D virtual campus environment and custom UI assets in Roblox Studio using Lua scripting. Engineered a dynamic quiz system featuring real-time score tracking, automated feedback, and custom GUI.',
    highlights: [
      'Interactive 3D virtual campus environment in Roblox Studio with Lua scripting.',
      'Dynamic quiz system with real-time score tracking, automated feedback & custom GUI.',
    ],
    stack: ['Roblox Studio', 'Lua', 'Custom GUI', '3D Environment'],
    year: 'Feb 2026 – May 2026',
    thumbnail: comingSoonImg,
    videoSrc: '',
    gallery: [
      { type: 'image', src: comingSoonImg, caption: 'Showreel & Visuals Coming Soon' },
      { type: 'image', src: technoSparkImg, caption: 'Campus Showcase Event' },
    ],
  },
  {
    id: 2,
    index: '02',
    title: 'SDAE Website Inventory',
    category: 'System Analyst & Fullstack',
    status: 'Fullstack Web',
    desc: 'Analyzed inventory workflows and designed System Flowcharts and Entity Relationship Diagrams (ERD). Built full CRUD features and ran unit testing using CodeIgniter 3, PHP, MySQL, JavaScript, and Tailwind CSS.',
    highlights: [
      'Analyzed inventory workflows and designed System Flowcharts & ERD.',
      'Full CRUD implementation and unit testing with CodeIgniter 3, PHP, MySQL & Tailwind CSS.',
    ],
    stack: ['CodeIgniter 3', 'PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    year: 'Sep 2025 – Dec 2025',
    thumbnail: dashboardSdaeImg,
    videoSrc: '',
    gallery: [
      { type: 'image', src: dashboardSdaeImg, caption: 'Main Inventory Dashboard' },
      { type: 'image', src: comingSoonImg, caption: 'Demo Showreel Coming Soon' },
    ],
  },
  {
    id: 3,
    index: '03',
    title: 'DeLuna Dental Care Apps',
    category: 'Project Manager',
    status: 'Web & Mobile',
    desc: 'Led Web & Flutter development for clinic booking, patient records, and financial reporting via field research. Managed team sprints on Trello and conducted functional testing to ensure cross-platform data sync.',
    highlights: [
      'Led Web & Flutter development for clinic booking, patient records & financial reporting.',
      'Managed team sprints on Trello and verified cross-platform data sync.',
    ],
    stack: ['Flutter', 'Web', 'Trello', 'Functional Testing'],
    year: 'Feb 2025 – May 2025',
    thumbnail: comingSoonImg,
    videoSrc: delunaVideo,
    gallery: [
      { type: 'video', src: delunaVideo, caption: 'DeLuna App Showreel' },
      { type: 'image', src: comingSoonImg, caption: 'App Preview' },
    ],
  },
  {
    id: 4,
    index: '04',
    title: 'SiPekat (Community Reporting Web)',
    category: 'UI/UX & Web Developer',
    status: 'End-to-End Web',
    desc: 'Developed SiPekat end-to-end from Figma prototypes to code using PHP, JavaScript, HTML, and MySQL. Designed relational database structures and optimized page load speed and mobile responsiveness.',
    highlights: [
      'End-to-end build from Figma prototypes to PHP, JavaScript, HTML & MySQL.',
      'Relational database design with optimized page speed & mobile responsiveness.',
    ],
    stack: ['Figma', 'PHP', 'JavaScript', 'HTML', 'MySQL'],
    year: 'Sep 2024 – Dec 2024',
    thumbnail: sipekatImg,
    videoSrc: '',
    gallery: [
      { type: 'image', src: sipekatImg, caption: 'SiPekat Web Interface' },
      { type: 'image', src: comingSoonImg, caption: 'Walkthrough Video Coming Soon' },
    ],
  },
  {
    id: 5,
    index: '05',
    title: 'Nexgen',
    category: 'UI/UX Designer',
    status: 'Design & Prototype',
    desc: 'Created high-fidelity wireframes, accessible layouts, and interactive Figma prototypes based on trend research. Conducted usability testing and delivered iterative mockups aligned with developer handoff specs.',
    highlights: [
      'High-fidelity wireframes, accessible layouts & interactive Figma prototypes.',
      'Usability testing and iterative mockups aligned with developer handoff specs.',
    ],
    stack: ['Figma', 'Wireframing', 'Usability Testing', 'Design System'],
    year: 'Sep 2024 – Dec 2024',
    thumbnail: nexgenImg,
    videoSrc: nexgenVideo,
    gallery: [
      { type: 'video', src: nexgenVideo, caption: 'Nexgen UI Showreel' },
      { type: 'image', src: nexgenImg, caption: 'Nexgen UI Showcase' },
    ],
  },
]

export const VOLUNTEER_GALLERY = [
  {
    id: 1,
    title: 'Alibaba Cloud Campus',
    role: 'Participant & Contributor',
    org: 'Alibaba Cloud Indonesia',
    year: '2026',
    thumb_src: alibaba1Img,
  },
  {
    id: 2,
    title: 'Alibaba Cloud Ceremony',
    role: 'Awardee / Cohort',
    org: 'Alibaba Cloud Academy',
    year: '2026',
    thumb_src: alibabaCeremonyImg,
  },
  {
    id: 3,
    title: 'LDKM Leadership Training',
    role: 'Student Leader',
    org: 'Horizon University Indonesia',
    year: '2025',
    thumb_src: ldkmImg,
  },
  {
    id: 4,
    title: 'Techno Spark Event',
    role: 'Awardee & Tech Crew',
    org: 'Horizon University Indonesia',
    year: '2025',
    thumb_src: technoSparkImg,
  },
  {
    id: 5,
    title: 'DAMC Campus Activity',
    role: 'Active Member',
    org: 'Student Tech Community',
    year: '2025',
    thumb_src: damcImg,
  },
  {
    id: 6,
    title: 'Alibaba Cloud Workshop',
    role: 'Cloud Learner',
    org: 'Alibaba Cloud Indonesia',
    year: '2026',
    thumb_src: alibaba2Img,
  },
]

export const CERTIFICATIONS = [
  {
    year: '2025',
    badge: 'Database Credential',
    title: 'SQL Database Programming',
    desc: 'Sertifikasi pemrograman basis data relasional, perancangan skema, dan query SQL dari Oracle Academy.',
    issuer: 'Oracle Academy',
    imageUrl: certOracleImg,
  },
  {
    year: '2025',
    badge: 'Data Analytics',
    title: 'Intro to Data Analyst Course',
    desc: 'Pengenalan analisis data, pengolahan dataset, dan visualisasi insight bisnis dari RevoU.',
    issuer: 'RevoU',
  },
  {
    year: '2025',
    badge: 'Campus Award',
    title: 'Campus Innovation Awards',
    desc: 'Penghargaan inovasi kampus atas kontribusi pada Techno Spark & proyek Roblox Metaverse Campus.',
    issuer: 'Horizon University Indonesia',
    imageUrl: technoSparkImg,
  },
  {
    year: '2026',
    badge: 'Cloud Credential',
    title: 'Alibaba Cloud Certified',
    desc: 'Sertifikasi kompetensi cloud computing dan infrastruktur layanan modern dari Alibaba Cloud.',
    issuer: 'Alibaba Cloud',
    imageUrl: certAlibabaImg,
  },
]
