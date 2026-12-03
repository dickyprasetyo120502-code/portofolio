export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
}

export interface TimelineItem {
  title: string;
  date: string;
  role?: string;
  bullets?: string[];
}

export const PORTFOLIO_DATA = {
  brand: 'DICKY.PR',
  roleTitle: 'Junior Full Stack Web Developer',
  hero: {
    eyebrow: "HELLO, I'M DICKY PRASETYO",
    subtitle:
      "I'm a Junior Full Stack Web Developer passionate about building functional, user-friendly, and scalable web applications.",
    location: 'Indonesia',
    status: 'Open to Opportunities',
    profileImage: '/assets/images/profile.jpeg',
    cvUrl: '/assets/cv/CV-Dicky-Prasetyo.pdf',
  },
  about: {
    workspaceImage: '/assets/images/workspace.jpeg',
    paragraphs: [
      'I am a Junior Web Developer with a strong interest in building web-based applications and websites.',
      'I have a solid understanding of HTML, CSS, JavaScript, TypeScript, React.js, Node.js, Express.js, as well as database management using PostgreSQL and Prisma ORM.',
      'I am experienced in developing both Frontend and Backend projects, building REST APIs, and integrating databases with applications.',
      'I am a fast learner, detail-oriented, able to collaborate effectively in a team, and eager to learn new technologies to continuously improve my web development skills.',
    ],
  },
  technicalSkills: [
    {
      category: 'FRONTEND',
      items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS'],
    },
    {
      category: 'BACKEND',
      items: ['Node.js', 'Express.js', 'REST API'],
    },
    {
      category: 'DATABASE',
      items: ['PostgreSQL', 'Prisma ORM', 'Supabase'],
    },
    {
      category: 'TOOLS',
      items: ['Git', 'GitHub', 'VS Code'],
    },
  ],
  additionalSkills: [
    'Problem Solving',
    'Team Communication',
    'Time Management',
    'Microsoft Office',
    'File Administration and Management',
    'Basic Data Analysis',
  ],
  allProjectsUrl: 'https://github.com/dickyprasetyo120502-code',
  projects: [
    {
      title: 'BERSUA COFFEE',
      description: 'A coffee shop website and digital point of sale (POS) application.',
      image: '/assets/images/bersua.png',
      tags: ['React.js', 'Node.js', 'PostgreSQL'],
      demoUrl: 'https://bersua-pos.vercel.app/',
      githubUrl: 'https://github.com/firmansyahagung803-a11y/bersua-pos',
    },
    {
      title: 'DESA KEDUNG JAYA',
      description: 'A digital village service portal.',
      image: '/assets/images/desa.png',
      tags: ['React.js', 'Tailwind CSS'],
      demoUrl: 'https://desa-kedung-jaya.vercel.app/',
      githubUrl: 'https://github.com/Dickypr12/DesaKedungJaya',
    },
    {
      title: 'KENANGANQR',
      description: 'A web-based digital memory gallery platform using QR codes.',
      image: '/assets/images/kenangan-qr.png',
      tags: ['React.js', 'Express.js', 'PostgreSQL'],
      demoUrl: 'https://kenangan-qr.vercel.app/',
      githubUrl: 'https://github.com/dickyprasetyo120502-code/KenanganQR',
    },
    {
      title: 'POSYANDU DIGITAL',
      description: 'A digital information system for managing Posyandu activities.',
      image: '/assets/images/posyandu.png',
      tags: ['React.js', 'Supabase'],
      demoUrl: 'https://posyandu-gamma.vercel.app/',
      githubUrl: 'https://github.com/dickyprasetyo120502-code/posyandu',
    },
  ] as Project[],
  workExperience: [
    {
      title: 'PT CIPAR SUKSES BERSAMA (SHOPEE)',
      date: 'March 2020 – September 2021',
      role: 'Warehouse / Operational Staff.',
    },
    {
      title: 'PT GLOBAL EKSPEDISI MANDIRI',
      date: 'January 2022 – December 2025',
      role: 'Courier / Delivery Partner.',
    },
    {
      title: 'PT PRAKARSA ALAM SEGAR',
      date: 'January 2026 – March 2026',
      role: 'Mixer Operator – Food Production.',
    },
  ] as TimelineItem[],
  internship: [
    {
      title: 'PT DUMBWAYS INDONESIA',
      date: 'October – December 2026',
      role: 'Full Stack Development Intern.',
      bullets: [
        'Developing web application features.',
        'Working with React.js and Node.js.',
        'Learning backend development and REST API integration.',
        'Working with databases.',
        'Collaborating on development projects.',
      ],
    },
  ] as TimelineItem[],
  education: [
    {
      title: 'UNIVERSITAS TERBUKA',
      role: "Bachelor's Degree – Information Systems",
      date: '2024 – Present',
      bullets: ['Status: Currently Studying.'],
    },
    {
      title: 'SMAN 2 BABELAN',
      date: '2016 – 2019',
    },
  ] as TimelineItem[],
  contact: {
    whatsappUrl: 'https://wa.me/6285880462647',
    emailUrl: 'mailto:dickyprasetyo120502@gmail.com',
    githubUrl: 'https://github.com/dickyprasetyo120502-code',
    linkedinUrl: 'https://www.linkedin.com/in/dicky-prasetyo-175886223',
  },
};
