import { ProfileData } from '../types';
import offCampusHubImage from '../Assets/offcampushub.webp';
import commitmentIssuesImage from '../Assets/commitment-issues.webp';
import jobBoardImage from '../Assets/job-board.webp';

export const portfolioData: ProfileData = {
  name: 'Noah Adeleye',
  title: 'Full-Stack Developer & Product Builder',
  headline:
    'I build practical products for real users: a housing platform for FUTA students, backend services at Markelo, and ML experiments on Nigerian-language news.',
  email: 'noahadeleye17@gmail.com',
  location: 'Lekki, Lagos, Nigeria',
  availability: 'Open to internships, freelance work, and collaborations',
  avatarUrl: 'https://github.com/noahadeleye17-coder.png',
  bioParagraphs: [
    "Hi, I'm Noah — a full-stack developer and Computer and Information Systems student at the Federal University of Technology, Akure (FUTA), based in Lekki, Lagos.",
    'I like building things that solve problems people around me actually have. Off-Campus Hub started because finding off-campus housing and roommates near FUTA was a mess of WhatsApp groups and word of mouth, so I built a real listings and roommate-matching platform for it, end to end — including an AI-assisted admin tool that parses raw landlord WhatsApp messages into structured listings.',
    "These days I'm a backend engineer at Markelo, co-technical lead of the Google Developer Group on campus at FUTA, and a DSN AI Bootcamp alum, where I fine-tuned multilingual models for Nigerian-language news. I work mainly in Node.js/Express and MongoDB on the backend, with React/Next.js on the frontend.",
  ],
  socialLinks: [
    {
      platform: 'github',
      label: 'GitHub',
      url: 'https://github.com/noahadeleye17-coder',
      username: 'noahadeleye17-coder',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/noah-adeleye/',
      username: 'noah-adeleye',
    },
    {
      platform: 'email',
      label: 'Email',
      url: 'mailto:noahadeleye17@gmail.com',
      username: 'noahadeleye17@gmail.com',
    },
  ],
  skillCategories: [
    {
      title: 'Frontend',
      description: 'Core interface technologies.',
      iconName: 'Layout',
      skills: [
        { name: 'JavaScript', iconSlug: 'javascript' },
        { name: 'TypeScript', iconSlug: 'typescript' },
        { name: 'HTML5', iconSlug: 'html5' },
        { name: 'CSS3', iconSlug: 'css3' },
        { name: 'React', iconSlug: 'react' },
        { name: 'Next.js', iconSlug: 'nextjs' },
        { name: 'Tailwind CSS', iconSlug: 'tailwindcss' },
      ],
    },
    {
      title: 'Backend & Data',
      description: 'Application and data foundations.',
      iconName: 'Server',
      skills: [
        { name: 'Node.js', iconSlug: 'nodejs' },
        { name: 'Express', iconSlug: 'express' },
        { name: 'MongoDB', iconSlug: 'mongodb' },
        { name: 'PostgreSQL', iconSlug: 'postgresql' },
        { name: 'REST APIs' },
      ],
    },
    {
      title: 'Workflow',
      description: 'Versioning, delivery, and collaboration.',
      iconName: 'GitBranch',
      skills: [
        { name: 'Git', iconSlug: 'git' },
        { name: 'GitHub', iconSlug: 'github' },
        { name: 'GitHub Actions', iconSlug: 'githubactions' },
        { name: 'Docker', iconSlug: 'docker' },
      ],
    },
    {
      title: 'Languages & Platforms',
      description: 'Languages and platforms I build in beyond the web stack.',
      iconName: 'Code2',
      skills: [
        { name: 'Python', iconSlug: 'python' },
        { name: 'C', iconSlug: 'c' },
        { name: 'Go', iconSlug: 'go' },
        { name: 'Rust', iconSlug: 'rust' },
        { name: 'Flutter', iconSlug: 'flutter' },
        { name: 'Dart', iconSlug: 'dart' },
      ],
    },
  ],
  projects: [
    {
      id: 'off-campus-hub',
      title: 'Off-Campus Hub',
      subtitle: 'Student housing and roommate-matching platform for FUTA students',
      description:
        'A full-stack listings directory connecting FUTA students with off-campus housing and compatible roommates — built and shipped solo, live in production.',
      fullDescription:
        'Off-Campus Hub replaces the scattered WhatsApp groups and word-of-mouth students relied on to find off-campus housing near FUTA. Students can browse verified listings with photos and video, filter by gate/location and price, and find roommates through an AI-scored compatibility matching system with a mutual-connect privacy flow. Landlords get their own dashboard, and admins get an AI-assisted control panel that can parse raw landlord WhatsApp messages into structured listing data.',
      category: 'Full Stack',
      image: offCampusHubImage,
      tags: ['Node.js', 'Express', 'MongoDB', 'Gemini API', 'JWT', 'Google OAuth', 'Cloudinary'],
      metrics: 'Live in production at offcampushub.ng',
      githubUrl: 'https://github.com/noahadeleye17-coder/campus-housing',
      liveUrl: 'https://offcampushub.ng',
      featured: true,
      highlights: [
        'Shipped an AI-assisted admin tool (Gemini API) that parses raw landlord WhatsApp messages into structured listing data',
        'Built AI-scored roommate compatibility matching with a privacy-gated mutual connect flow',
        'Added server-side rendering and a dynamic sitemap so shared listing links rank and unfurl correctly',
        'Building a Capacitor-wrapped installable PWA for Play Store distribution',
        'Full admin dashboard for managing all listings, users, and site content',
      ],
      architectureNotes:
        'Node.js/Express backend with MongoDB Atlas via Mongoose, JWT and Google OAuth for auth, the Gemini API for listing parsing and roommate scoring, Cloudinary for media with a Sharp-based image pipeline, and a vanilla HTML/CSS/JS frontend with Leaflet for maps. Deployed on Render with a custom domain.',
    },
    {
      id: 'commitment-issues',
      title: 'Commitment Issues',
      subtitle: 'A shareable git-commit personality readout',
      description:
        'A fun web app that turns your git commit history into a shareable personality readout — streaks, peak coding hours, messiest day, and a personality archetype.',
      fullDescription:
        'Connect your GitHub account (or paste a git log) and Commitment Issues analyzes your commit history to generate a shareable personality readout: your commit streaks, peak coding hours, your messiest commit day, and an overall developer archetype, complete with a dynamic social share image.',
      category: 'Mobile & Web',
      image: commitmentIssuesImage,
      tags: ['Next.js', 'TypeScript', 'GitHub OAuth', 'Vercel'],
      metrics: 'Turns real commit history into a shareable developer profile',
      githubUrl: 'https://github.com/noahadeleye17-coder/Commitment-issues',
      liveUrl: 'https://commitment-issues-alpha.vercel.app',
      featured: true,
      highlights: [
        "Built GitHub OAuth flow to pull a user's real commit history",
        'Generated dynamic Open Graph share images per result using next/og',
        'Added scroll-reveal animations to the results page for a more polished reveal',
      ],
      architectureNotes:
        'Next.js app deployed on Vercel, using GitHub OAuth for repo access and next/og for dynamic social share images.',
    },
    {
      id: 'news-classification',
      title: 'Multilingual News Classification',
      subtitle: 'mT5 topic classification & headline generation for Nigerian languages — DSN AI Bootcamp',
      description:
        'Fine-tuned mT5-small with LoRA for topic classification and headline generation on Hausa, Igbo, Yoruba, and Nigerian Pidgin news text.',
      fullDescription:
        'Built at the DSN AI Bootcamp under a sub-1B-parameter, single-GPU compute constraint: mT5-small fine-tuned with LoRA for topic classification and headline generation across Hausa, Igbo, Yoruba, and Nigerian Pidgin news text. Along the way I diagnosed a multi-task collapse — the model defaulting to the majority class — and resolved it by splitting into dedicated classification and generation models.',
      category: 'AI & ML',
      image: '',
      tags: ['Python', 'mT5', 'LoRA', 'Kaggle'],
      metrics: '74.86% classification accuracy',
      githubUrl: '',
      liveUrl: '',
      featured: false,
      highlights: [
        'Fine-tuned mT5-small with LoRA on four Nigerian languages under a sub-1B-parameter, single-GPU constraint',
        'Diagnosed a multi-task collapse and resolved it by splitting into dedicated classification and generation models',
        'Reached 74.86% classification accuracy',
      ],
      architectureNotes:
        'mT5-small with LoRA adapters trained on Kaggle GPUs; separate classification and generation models after diagnosing multi-task collapse in the joint setup.',
    },
    {
      id: 'codealpha-job-board',
      title: 'Job Board Platform',
      subtitle: 'Backend task for the CodeAlpha Backend Development internship',
      description:
        'A backend-focused job board platform built as part of a CodeAlpha Backend Development internship task.',
      fullDescription:
        'Built as one of the required tasks for a CodeAlpha Backend Development internship: a job board platform covering job postings, applications, and admin management end to end, using the same backend stack as my other projects.',
      category: 'Full Stack',
      image: jobBoardImage,
      tags: ['Node.js', 'Express', 'MongoDB', 'Mongoose'],
      githubUrl: '',
      liveUrl: '',
      featured: false,
      highlights: [
        'Covered job postings, applications, and admin management end to end',
        'Reused and reinforced the same Node/Express/MongoDB patterns from Off-Campus Hub',
      ],
      architectureNotes:
        'Node.js/Express with MongoDB via Mongoose, following the same backend conventions as my other projects.',
    },
  ],
  experiences: [
    {
      id: 'exp-och',
      role: 'Founder & Solo Developer',
      company: 'Off-Campus Hub',
      period: 'Oct 2025 — Present',
      location: 'Nigeria (Remote)',
      description: [
        'Founded and built solo a full-stack housing and roommate-matching platform for FUTA students — Node.js/Express with MongoDB/Mongoose, JWT and Google OAuth, deployed to offcampushub.ng on Render.',
        'Shipped an AI-assisted admin tool (Gemini API) that parses raw landlord WhatsApp messages into structured listing data, and an AI-scored roommate compatibility matching system.',
        'Improved discoverability and reliability with server-side rendering for SEO, a dynamic sitemap, and a Capacitor-wrapped installable PWA in progress for Play Store distribution.',
      ],
      technologies: ['Node.js', 'Express', 'MongoDB', 'Gemini API', 'Google OAuth', 'Render'],
    },
    {
      id: 'exp-markelo',
      role: 'Backend Engineer',
      company: 'Markelo',
      period: 'Oct 2026 — Present',
      location: 'Remote',
      description: [
        'Design, build, and maintain backend services and REST APIs powering the Markelo platform.',
        'Collaborate with frontend and product teams to deliver features from specification through to production.',
      ],
      technologies: ['Backend services', 'REST APIs'],
    },
    {
      id: 'exp-gdg',
      role: 'Co-Technical Lead',
      company: 'Google Developer Group on Campus, FUTA',
      period: 'Jul 2026 — Present',
      location: 'Nigeria',
      description: [
        'Co-lead a technical team organizing events and bootcamps for the campus developer community.',
        'Run outreach and teaching sessions introducing young people to technical stacks and computer science fundamentals.',
      ],
      technologies: ['Developer community', 'Workshops', 'Mentoring'],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech, Computer and Information Systems',
      institution: 'Federal University of Technology, Akure (FUTA)',
      period: 'Expected Sep 2029',
      details:
        'Coursework in software engineering fundamentals, databases, and systems design, alongside shipping production web applications and co-leading the campus Google Developer Group.',
    },
  ],
};

/** @deprecated kept as an alias while older imports migrate */
export const defaultPortfolioData = portfolioData;
