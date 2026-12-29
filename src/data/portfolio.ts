export interface NavItem {
  label: string;
  to: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
  fullWidth?: boolean;
  horizontal?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  linkLabel: string;
  linkUrl: string;
  points: string[];
  plateVariant: 'sahay' | 'hub' | 'billing' | 'portfolio';
  previewImage?: string;
  alt: string;
  primary?: boolean;
}

export interface EducationItem {
  period: string;
  title: string;
  school: string;
  scorePrefix?: string;
  scoreStrong?: string;
  scoreSuffix?: string;
  rank?: string;
  primary?: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  dateLabel: string;
  paragraphs: string[];
  points?: string[];
  primary?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  date: string;
  image?: string;
  primary?: boolean;
}

export const PROFILE = {
  monogram: 'TP',
  name: 'Tusharkanta Palo',
  greeting: 'Hello, I’m',
  role: 'Computer Science Engineering Student & Web Developer',
  heroParagraph:
    'I build practical software projects with HTML, CSS, Python, JavaScript, C and modern web technologies, with a growing focus on AI/ML and problem solving.',
  githubUrl: 'https://github.com/tusharkantapalo',
  linkedinUrl: 'https://www.linkedin.com/in/tusharkantapalo/',
  phone: '+91 63711 03045',
  email: 'tusharkantapalo@gmail.com',
  portraitPath: `${import.meta.env.BASE_URL}assets/aistudio/profile_40fc347c.jpeg`,
  heroBgPath: `${import.meta.env.BASE_URL}assets/aistudio/hero_background_6ccd110e.png`,
  footerText: '© 2026 Tusharkanta Palo. All Rights Reserved',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Education', to: '/education' },
  { label: 'Experiences', to: '/experience' },
  { label: 'Certifications', to: '/certifications' },
];

export const ABOUT_CONTENT = {
  title: 'About Me',
  mainParagraph:
    'I am a Computer Science and Engineering undergraduate at Silicon Institute of Technology (SIT), Bhubaneswar, passionate about software development, problem-solving, and emerging technologies.',
  moreParagraphs: [
    'I have a strong foundation in C, Python, Java, Data Structures & Algorithms (DSA) and Design & Analysis of Algorithms (DAA), along with working knowledge of HTML, CSS, and JavaScript. I have completed a Python programming internship, gaining hands-on experience in Object-Oriented Programming.',
    'My project experience includes SAHAY-AI, Elective Course Advisor developed during the TCS Technology Day Hackathon, Subscription Billing Engine built using Python and personal portfolio websites developed for myself and my brother.',
    'Currently, I am exploring Artificial Intelligence and Machine Learning while strengthening my expertise in software engineering and full-stack development.',
    'I am always eager to learn, build impactful solutions, collaborate on innovative projects, and grow as a software engineer.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['C', 'Python', 'Java', 'JavaScript'],
  },
  {
    title: 'Web Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap (Frame Work)'],
  },
  {
    title: 'CS Fundamentals',
    items: [
      'DSA(Data Structure & Algorithm)',
      'DAA(Design & Analysis of Algorithms)',
      'OOP(Object Oriented Programming)',
      'Git',
    ],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Currently Exploring',
    items: ['AI/ML', 'Data Science'],
    fullWidth: true,
    horizontal: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sahay-ai',
    title: 'SAHAY AI — AI-Assisted Mental Health Support & Self-Screening Platform',
    linkLabel: 'View Live Website',
    linkUrl: 'https://sahay-ai.ai.studio/',
    alt: 'Trauma assesment Preview',
    plateVariant: 'sahay',
    previewImage: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-29_at_8.27.19_PM_7fa0b911.png`,
    primary: true,
    points: [
      'PCL-5-based trauma screening with automated scoring and symptom-cluster analysis.',
      'AI-assisted insights using Google Gemini for personalized screening summaries.',
      'Crisis keyword detection with guidance toward Tele-MANAS (14416) for urgent support.',
      'Interactive 5-4-3-2-1 grounding exercise for immediate sensory grounding.',
      'Therapist discovery and booking framework supporting modalities like EMDR, IFS and Somatic Experiencing.',
      'Full-stack architecture built with React, TypeScript, Node.js/Express, Firebase and Gemini API.',
    ],
  },
  {
    id: 'portfolio-hub',
    title: 'Responsive Portfolio Platform & Content Hub',
    linkLabel: 'View Live Website',
    linkUrl: 'https://chinmayakumarpalo.netlify.app/',
    alt: 'Responsive Portfolio Hub Preview',
    plateVariant: 'hub',
    previewImage: `${import.meta.env.BASE_URL}assets/aistudio/Chinmayaku_Palo_89d90b48.png`,
    points: [
      'Responsive UI: Modern, responsive design optimized for mobile, tablet, and desktop.',
      'Interactive Sections: Organized skills, education, and projects into clean, intuitive sections.',
      'Social & Contact Integration: Integrated LinkedIn, GitHub, and contact form for easy networking.',
      'Performance Optimized: Deployed on Netlify for fast, reliable, and seamless performance.',
      'Blog Feature: Developing a dedicated platform for publishing and managing technical articles.',
    ],
  },
  {
    id: 'subscription-billing-engine',
    title: 'Subscription Billing Engine',
    linkLabel: 'View Code',
    linkUrl: 'https://github.com/tusharkantapalo/Subscription_billing_engine.git',
    alt: 'Subscription Billing Engine Preview',
    plateVariant: 'billing',
    previewImage: `${import.meta.env.BASE_URL}assets/previews/subscription_billing_engine.png`,
    points: [
      'Developed Python subscription billing engine.',
      'Implemented billing, discounts, invoices, payments.',
      'Built modular OOP SQLite architecture.',
      'Simulated real-world SaaS billing workflows.',
      'Concepts used: Python3, SQLite, TDD, OOP, Polymorphism, ABC, Data Classes, Git, GitHub',
    ],
  },
  {
    id: 'elective-course-adviser',
    title: 'Elective Course Adviser',
    linkLabel: 'View Live Website',
    linkUrl: 'https://optionbreaker.ai.studio/',
    alt: 'Elective Course Adviser Preview',
    plateVariant: 'portfolio',
    previewImage: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-29_at_8.02.25_PM_5861b089.png`,
    points: [
      'Hackathon: Developed the initial concept during the TCS Technology Day hackathon as a team of five.',
      'Post-Hackathon Development: Continued working on the project independently after the event to complete the remaining features and make the platform fully functional.',
      'AI Student Assistant: Integrated an AI-powered chatbot to answer student queries related to courses, workload, and career alignment.',
      'Scalable Backend: Implemented Firebase for secure user authentication and backend operations.',
      'Dynamic Database: Used Cloud Firestore for real-time storage of community-contributed courses and student profiles.',
      'Smart Recommendations: Developed a recommendation system that suggests suitable course combinations based on students\' career goals and CGPA.',
      'Zero-Conflict Timetabling: Implemented automatic timetable clash detection to ensure conflict-free elective selection.',
      'Prerequisite Verification: Added an eligibility-checking mechanism to verify academic history and course prerequisites.',
      'Successful Completion: Transformed the initial hackathon prototype into a fully functional, production-ready full-stack platform.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2025 - 2029',
    title: 'B.Tech in Computer Science and Engineering',
    school: 'Silicon Institute of Technology, Bhubaneswar, Odisha',
    scorePrefix: 'CGPA - ',
    scoreStrong: '9.73',
    rank: '33rd among 878 students',
    primary: true,
  },
  {
    period: '2023',
    title: '12th Standard',
    school: 'Saraswati Vidya Mandir H.S. School, Berhampur, Odisha',
    scoreStrong: 'CHSE Board',
    scoreSuffix: ' — 84%',
  },
  {
    period: '2021',
    title: '10th Standard',
    school: 'Saraswati Sishu Vidya Mandir, Berhampur, Odisha',
    scoreStrong: 'BSE Board',
    scoreSuffix: ' — 95%',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'syllogistek',
    title: 'Student Intern at Syllogistek Private Limited',
    dateLabel: 'Start Date - 25th May 2026 | End Date - 18th June 2026',
    primary: true,
    paragraphs: [
      'During this internship, I gained hands-on experience in Python, Object-Oriented Programming (OOP), Data Structures & Algorithms, SQLite, Git/GitHub, File Handling, Exception Handling, and Software Development through practical assignments and coding sessions.',
      'As my final project, I developed a Subscription Billing Engine using Python and Test-Driven Development (TDD), implementing recurring billing, pricing strategies, discounts, tax calculations, invoice generation, payment processing, and subscription lifecycle management.',
    ],
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026 — Full-Stack Developer',
    dateLabel: 'Date - 19 September 2026',
    paragraphs: [
      'Participated in Smart India Hackathon 2026 as a Full-Stack Developer and contributed to the development of SAHAY AI, a digital mental health support platform.',
    ],
    points: [
      'Developed the responsive frontend using React, TypeScript, Tailwind CSS, and Vite.',
      'Built the Node.js/Express backend and API layer for secure server-side operations.',
      'Integrated Firebase for cloud-based data persistence and application functionality.',
      'Implemented PCL-5-based self-screening and automated scoring with symptom-cluster analysis.',
      'Integrated Google Gemini API for AI-assisted screening insights and report generation.',
      'Developed a crisis-keyword safety layer and an interactive 5-4-3-2-1 grounding exercise.',
      'Contributed to the platform architecture, integration, testing, and deployment of the live application.',
      'Collaborated with a 6-member multidisciplinary team across AI/ML, research, documentation, and presentation.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ieee-minds-2026',
    title: 'Certificate of Presentation — IEEE MINDS 2026',
    date: 'November 2026',
    image: `${import.meta.env.BASE_URL}assets/aistudio/ONLINE_PRESENTATION_CERTIFICATES-102_pages-to-jpg-0001_0a69b707.jpg`,
    primary: true,
  },
  {
    id: 'python-foundation-freshman-engineering',
    title: 'Python Foundation For Freshman Engineering',
    date: '25th May 2026 – 20th June 2026',
    image: `${import.meta.env.BASE_URL}assets/aistudio/PYTHON_d71716fa.jpg`,
  },
  {
    id: 'sih-internal-round',
    title: 'Smart India Hackathon(SIH) Internal Round',
    date: '19th Sept 2026',
    image: `${import.meta.env.BASE_URL}assets/aistudio/SIH_page-0001_ecad7518.jpg`,
  },
];
