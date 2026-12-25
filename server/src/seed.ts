import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { Admin } from './models/Admin.js';
import { Profile } from './models/Profile.js';
import { Project } from './models/Project.js';
import { Skill } from './models/Skill.js';
import type { IProfileDTO, IProjectDTO, ISkillDTO } from './types/shared.js';

export const SEED_PROFILE: IProfileDTO = {
  greeting: 'Hi, I am',
  name: 'Nithinprabu V',
  role: 'Founder @ Nuvam Infotech Pvt Ltd',
  mobileGreeting: 'Hi, I am Nithinprabu V',
  mobileRole: 'Founder @ Nuvam Infotech Pvt Ltd',
  heroImageUrl: '/images/hero-portrait.png',
  mobileHeroImageUrl: '/images/mobile-hero-bg.jpg',
  logoText: 'NV',
  itBerriesTitle: 'IT BERRIES',
  itBerriesSummary:
    'I am a member of the ITberries student scientific club for internet and new-technology enthusiasts. Together we design and develop websites and web applications, and organize the 6th edition of the Ciemna Strona UX conference—where I gain hands-on teamwork and time-pressure experience as a Front-End Developer.',
  itBerriesFullText:
    'ITberries is a student scientific club for internet and new-technology enthusiasts. As an active member, I focus on designing and developing websites and web applications, building interactive prototypes in Figma and React, and collaborating with fellow engineers on real-world projects.\n\nA highlight of our work is organizing the 6th edition of the Ciemna Strona UX conference—an event dedicated to practical UX research, design systems, and bridging the gap between designers and developers. Through ITberries I gained hands-on teamwork and time-pressure experience as a Front-End Developer.',
  itBerriesLinkUrl: '#portfolio',
  aboutHeading: 'ABOUT ME',
  aboutIntro:
    'I am Nithinprabu V, Founder @ Nuvam Infotech Pvt Ltd. Focused on building modern web products, full-stack TypeScript & MERN applications, and clean high-contrast user interfaces designed for real-world impact.',
  aboutExpanded:
    'At Nuvam Infotech Pvt Ltd, I lead product architecture, UI/UX engineering, and end-to-end delivery across React, Node.js, Express, MongoDB, and TypeScript.\n\nEvery project starts with clear hierarchy, purposeful spacing, and dependable performance across desktop, tablet, and mobile devices.',
  services: [
    {
      id: 'design',
      title: 'DESIGN',
      description:
        'I can design the website based on your needs and suggestions. I can also create the design from scratch and consult you during the work.',
      iconKey: 'design',
    },
    {
      id: 'development',
      title: 'DEVELOPMENT',
      description:
        'Based on a project created by me or another one, sent by you, I can program the website to be fully functional and responsive.',
      iconKey: 'development',
    },
    {
      id: 'maintenance',
      title: 'MAINTENANCE',
      description:
        'In case of any problems or the need for changes, I can introduce new functionalities and solutions so the site stays fast and reliable.',
      iconKey: 'maintenance',
    },
  ],
  contactIntro:
    'Have a project in mind, want to collaborate with Nuvam Infotech Pvt Ltd, or simply want to say hello? Fill out the form below and I will get back to you promptly.',
  socialLinks: [
    { platform: 'email', label: 'Email', url: 'mailto:contact@nuvaminfotech.com' },
    { platform: 'github', label: 'GitHub', url: 'https://github.com/Nithinhelloweb' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
    { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
  ],
  footerCopyright: '@2026 Nithinprabu V All Rights Reserved.',
};

export const SEED_SKILLS: ISkillDTO[] = [
  // USING NOW (8 icons, 4x2 grid)
  { name: 'HTML5', category: 'USING_NOW', iconKey: 'html5', order: 1 },
  { name: 'CSS3', category: 'USING_NOW', iconKey: 'css3', order: 2 },
  { name: 'SASS', category: 'USING_NOW', iconKey: 'sass', order: 3 },
  { name: 'JAVASCRIPT', category: 'USING_NOW', iconKey: 'javascript', order: 4 },
  { name: 'REACT', category: 'USING_NOW', iconKey: 'react', order: 5 },
  { name: 'BOOTSTRAP', category: 'USING_NOW', iconKey: 'bootstrap', order: 6 },
  { name: 'GIT', category: 'USING_NOW', iconKey: 'git', order: 7 },
  { name: 'FIGMA', category: 'USING_NOW', iconKey: 'figma', order: 8 },

  // LEARNING (4 icons, 4x1 grid)
  { name: 'NODEJS', category: 'LEARNING', iconKey: 'nodejs', order: 1 },
  { name: 'MySQL', category: 'LEARNING', iconKey: 'mysql', order: 2 },
  { name: 'MONGODB', category: 'LEARNING', iconKey: 'mongodb', order: 3 },
  { name: 'TYPESCRIPT', category: 'LEARNING', iconKey: 'typescript', order: 4 },

  // OTHER SKILLS (4 icons, 4x1 grid)
  { name: 'ANGIELSKI\nC1/C2', category: 'OTHER_SKILLS', iconKey: 'flag_uk', order: 1 },
  { name: 'HISZPAŃSKI\nB1/B2', category: 'OTHER_SKILLS', iconKey: 'flag_es', order: 2 },
  { name: 'C++', category: 'OTHER_SKILLS', iconKey: 'cpp', order: 3 },
  { name: 'C', category: 'OTHER_SKILLS', iconKey: 'c', order: 4 },
];

export const SEED_PROJECTS: IProjectDTO[] = [
  {
    slug: 'hex-tunnel-ui',
    title: 'HexGrid Audio',
    subtitle: 'designed',
    description: 'Futuristic dark-mode synthesizer interface and visual identity exploration.',
    fullCaseStudy:
      'HexGrid Audio explores high-contrast geometric rhythm in music production interfaces. Designed in Figma with modular dark surfaces, crisp purple/magenta signal indicators, and keyboard-first workflows that minimize visual fatigue during long studio sessions.',
    tags: ['designed'],
    techStack: ['Figma', 'Design System', 'Prototyping'],
    imageUrl: '/images/project-hex-tunnel.jpg',
    demoUrl: 'https://example.com/hexgrid',
    repoUrl: 'https://github.com/',
    featured: false,
    defaultHover: false,
    order: 1,
  },
  {
    slug: 'eatsome',
    title: 'eatsome.',
    subtitle: 'coded, designed',
    description: 'Restaurant browsing in React.js (using Yelp API)',
    fullCaseStudy:
      'eatsome. is a responsive restaurant discovery web application built with React.js and powered by the Yelp Fusion API. Users can search restaurants by cuisine or location, sort results by rating, price tier, and distance, and inspect crisp photo cards tailored for quick decision-making on both desktop and mobile.\n\nI designed the complete UI from initial wireframes to high-fidelity mockups and engineered the state management, debounced search filtering, and API integration layer.',
    tags: ['coded', 'designed'],
    techStack: ['React.js', 'TypeScript', 'Yelp API', 'SASS'],
    imageUrl: '/images/project-eatsome.jpg',
    demoUrl: 'https://example.com/eatsome',
    repoUrl: 'https://github.com/',
    featured: true,
    defaultHover: true,
    order: 2,
  },
  {
    slug: 'apex-motorsport-showcase',
    title: 'Apex Auto Gallery',
    subtitle: 'coded, designed',
    description: 'Editorial automotive showroom website with high-resolution gallery filtering.',
    fullCaseStudy:
      'Inspired by Formula 1 and European grand touring design, Apex Auto Gallery presents curated photography and vehicle telemetry specs inside a minimalist monochrome layout. Features smooth image transitions, responsive grid breakpoints, and keyboard-accessible lightbox navigation.',
    tags: ['coded', 'designed'],
    techStack: ['React.js', 'CSS Grid', 'Express.js', 'MongoDB'],
    imageUrl: '/images/project-supercar.jpg',
    demoUrl: 'https://example.com/apex-gallery',
    repoUrl: 'https://github.com/',
    featured: false,
    defaultHover: false,
    order: 3,
  },
  {
    slug: 'horizon-portal-webgl',
    title: 'Horizon Portal',
    subtitle: 'coded',
    description: 'Interactive landing page experiment with layered parallax and shader-like lighting.',
    fullCaseStudy:
      'Horizon Portal is a front-end engineering showcase combining smooth scroll choreography, dark ambient gradients, and lightweight CSS compositing techniques to achieve crisp 60fps animations across desktop and mobile browsers.',
    tags: ['coded'],
    techStack: ['TypeScript', 'HTML5', 'CSS3', 'Vite'],
    imageUrl: '/images/project-portal.jpg',
    demoUrl: 'https://example.com/horizon-portal',
    repoUrl: 'https://github.com/',
    featured: false,
    defaultHover: false,
    order: 4,
  },
  {
    slug: 'veloce-configurator',
    title: 'Veloce Spec',
    subtitle: 'coded',
    description: 'Full-stack MERN vehicle comparison and specification explorer.',
    fullCaseStudy:
      'Built as a full-stack exercise using MongoDB, Express, React, and Node.js, Veloce Spec lets enthusiasts compare drivetrain metrics, aerodynamics data, and lap times stored in MongoDB with instant server-side filtering and TypeScript validation end to end.',
    tags: ['coded'],
    techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'TypeScript'],
    imageUrl: '/images/project-supercar.jpg',
    demoUrl: 'https://example.com/veloce-spec',
    repoUrl: 'https://github.com/',
    featured: false,
    defaultHover: false,
    order: 5,
  },
  {
    slug: 'ciemna-strona-ux',
    title: 'Ciemna Strona UX',
    subtitle: 'designed',
    description: 'Conference branding, event posters, and web schedule layout for ITberries.',
    fullCaseStudy:
      'Visual identity and responsive web concept created for the Ciemna Strona UX conference organized with the ITberries scientific club. Focused on bold typographic hierarchy, stark monochrome framing punctuated by electric neon accents, and clear session scannability.',
    tags: ['designed'],
    techStack: ['Figma', 'Branding', 'UI Design'],
    imageUrl: '/images/project-hex-tunnel.jpg',
    demoUrl: 'https://example.com/ciemna-strona-ux',
    repoUrl: 'https://github.com/',
    featured: false,
    defaultHover: false,
    order: 6,
  },
];

async function runSeed(): Promise<void> {
  const ok = await connectDB();
  if (!ok) {
    process.exit(1);
  }

  try {
    // Upsert single Profile
    const existingProfile = await Profile.findOne();
    if (!existingProfile) {
      await Profile.create(SEED_PROFILE);
      console.log('[SEED] Created Profile document.');
    } else {
      console.log('[SEED] Profile already exists (skipping overwrite).');
    }

    // Seed Skills if empty
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      await Skill.insertMany(SEED_SKILLS);
      console.log(`[SEED] Inserted ${SEED_SKILLS.length} skills.`);
    } else {
      console.log(`[SEED] Skills already exist (${skillCount} records).`);
    }

    // Upsert Projects by slug
    for (const proj of SEED_PROJECTS) {
      await Project.updateOne({ slug: proj.slug }, { $setOnInsert: proj }, { upsert: true });
    }
    const totalProjects = await Project.countDocuments();
    console.log(`[SEED] Projects ready (${totalProjects} records).`);

    // Ensure Admin user exists
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@portfolio.local').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      await Admin.create({ email: adminEmail, passwordHash, name: 'Nithinprabu V Admin' });
      console.log(`[SEED] Created admin account (${adminEmail}).`);
    } else {
      console.log(`[SEED] Admin account already exists (${adminEmail}).`);
    }

    console.log('[SEED] Done.');
  } finally {
    await mongoose.disconnect();
  }
}

runSeed().catch((err) => {
  console.error('[SEED] Failed:', err);
  process.exit(1);
});
