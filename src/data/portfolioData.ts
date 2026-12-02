import type { PixelIconName } from '../components/PixelIcon';

export interface ProjectItem {
  name: string;
  sub: string;
  img?: string;
  imgAspect?: string;
  desc: string;
  bullets: string[];
  tags: string[];
  gh?: string;
  inDevelopment?: boolean;
  color: string;
  badge: string;
  frameColor: string;
  cardBgVar: string;
  pixelIcon: PixelIconName;
}

// Resolves public/ files against Vite's base so they also work on a GitHub Pages
// project site (https://<user>.github.io/portfolio/) and not only at the domain root.
export const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const scrollBehavior = (): ScrollBehavior =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';

export const RESUME_URL = asset('assets/aistudio/resume_66de53e8.pdf');
export const RESUME_FILENAME = 'Yashwant_Tripathi_Resume.pdf';
export const GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=yashwanttripathi001@gmail.com&su=Hello%20Yashwant';

export async function downloadResume(): Promise<boolean> {
  try {
    const res = await fetch(RESUME_URL);
    if (!res.ok) throw new Error('Fetch failed');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = RESUME_FILENAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    window.dispatchEvent(new CustomEvent('yt:downloaded', { detail: RESUME_FILENAME }));
    return true;
  } catch {
    const a = document.createElement('a');
    a.href = RESUME_URL;
    a.download = RESUME_FILENAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.dispatchEvent(new CustomEvent('yt:downloaded', { detail: RESUME_FILENAME }));
    return false;
  }
}

export const PROJECTS: ProjectItem[] = [
  {
    name: 'CloudGuard',
    sub: 'Offline AWS-Style Security Config Analyzer',
    img: asset('assets/aistudio/cloudguard_a85141bb.webp'),
    imgAspect: '16 / 10',
    desc: 'Python scanner for simulated AWS-style security-group JSON. Flags unrestricted IPv4/IPv6 access and risky TCP ports, then writes JSON and searchable HTML reports with severity and remediation. Unit-tested; never connects to live AWS.',
    bullets: [
      'Reads simulated AWS-style security-group JSON, with no live AWS connection',
      'Flags open IPv4/IPv6 access and selected risky TCP ports',
      'Writes JSON and searchable HTML with severity and remediation',
      'Covered by automated unit tests'
    ],
    tags: ['Python', 'JSON', 'Pytest', 'Security'],
    gh: 'https://github.com/yashwanttripathi1024/CloudGuard',
    color: 'linear-gradient(145deg, #312e81, #0f172a)',
    badge: 'SECURITY SCANNER',
    frameColor: '#ceff42',
    cardBgVar: 'var(--kpi-lavender)',
    pixelIcon: 'shield'
  },
  {
    name: 'CivicLens',
    sub: 'Empowering Community Voices · AI Grievance Platform',
    img: asset('assets/aistudio/image_842866b5.webp'),
    imgAspect: '10 / 9',
    desc: 'Team-built civic intelligence platform for complaint intake, category classification, department assignment, SLA tracking and status history. Shortlisted at Bihar Cyber Hackathon 2026 (Team CH26-79SF).',
    bullets: [
      'Complaint intake, category classification and department assignment',
      'SLA tracking with a full status history',
      'Public-source YouTube monitoring via the YouTube Data API'
    ],
    tags: ['Python', 'FastAPI', 'SQLite', 'REST APIs'],
    gh: 'https://github.com/yashwanttripathi1024/civiclens',
    color: 'linear-gradient(145deg, #bae6fd, #0284c7)',
    badge: 'CIVIC TECH · HACKATHON SHORTLIST',
    frameColor: '#38bdf8',
    cardBgVar: 'var(--kpi-sky)',
    pixelIcon: 'megaphone'
  },
  {
    name: 'ThreatLens',
    sub: 'OSINT Link & Evidence Mapper',
    inDevelopment: true,
    desc: 'Currently in active development: designed to collect, link, and visualize OSINT data points with chain-of-custody tracking and graph-based evidence correlation.',
    bullets: [
      'Links IPs, domains and emails as an evidence graph',
      'Keeps chain-of-custody metadata on every finding',
      'Architecture planned with vanilla HTML/CSS/JS and FastAPI'
    ],
    tags: ['Python', 'FastAPI', 'OSINT'],
    color: 'linear-gradient(145deg, #0d9488, #042f2e)',
    badge: 'IN DEVELOPMENT · OSINT & FORENSICS',
    frameColor: '#6ef3d6',
    cardBgVar: 'var(--kpi-mint)',
    pixelIcon: 'radar'
  },
  {
    name: 'FasalSetu',
    sub: 'Hindi-First AI Tooling for Farmers',
    inDevelopment: true,
    desc: 'Currently in the development phase: Hindi-language farming assistant concept featuring crop advisory, weather integration, and mandi price lookups with mobile-first accessibility.',
    bullets: [
      'Mandi price advisory concept for Uttar Pradesh farmers',
      'Hindi-first interface under the Saarthi AI initiative',
      'Currently in active prototype development'
    ],
    tags: ['Python', 'AI', 'Hindi NLP'],
    color: 'linear-gradient(145deg, #ca8a04, #422006)',
    badge: 'IN DEVELOPMENT · LINKEDIN FEATURED',
    frameColor: '#ffe24a',
    cardBgVar: 'var(--kpi-yellow)',
    pixelIcon: 'wheat'
  },
  {
    name: 'CampusLoop',
    sub: 'Student Marketplace',
    inDevelopment: true,
    desc: 'Currently in development: Flask marketplace for selling and renting items on campus with user accounts, listings, booking requests, payment-status handling and OTP confirmation.',
    bullets: [
      'User accounts, listings and booking requests',
      'Payment-status handling workflow',
      'OTP confirmation at pickup and return'
    ],
    tags: ['Python', 'Flask', 'SQLAlchemy'],
    color: 'linear-gradient(145deg, #ea580c, #431407)',
    badge: 'IN DEVELOPMENT · CAMPUS PLATFORM',
    frameColor: '#ff9e7d',
    cardBgVar: 'var(--kpi-coral)',
    pixelIcon: 'bag'
  }
];

export interface PinItem {
  type: string;
  title: string;
  sub: string;
  pixelIcon: PixelIconName;
  color: 'y' | 'o' | 'l' | 'b' | 'v';
  detail: string;
  spotlightTitle: string;
  spotlightBody: string;
  linkLabel: string;
  linkUrl: string;
  linkPlatform: 'github' | 'linkedin';
}

export const PINS: PinItem[] = [
  {
    type: 'HACKATHON · SHORTLISTED',
    title: 'Shortlisted · Bihar Cyber Hackathon 2026',
    sub: 'CivicLens · Team CH26-79SF',
    pixelIcon: 'trophy',
    color: 'b',
    detail: 'Submitted CivicLens — an AI-powered grievance classification and routing platform — to the Bihar Police Cyber Hackathon 2026. Team CH26-79SF was shortlisted.',
    spotlightTitle: 'GitHub Repository · CivicLens',
    spotlightBody: 'Team CH26-79SF shortlisted at Bihar Police Cyber Hackathon 2026 for building CivicLens.',
    linkLabel: 'View CivicLens on GitHub',
    linkUrl: 'https://github.com/yashwanttripathi1024/civiclens',
    linkPlatform: 'github'
  },
  {
    type: 'CTF · 2ND RANK WINNER',
    title: '2nd Rank · CTF Competition (Round 2)',
    sub: 'Capture The Flag · Cybersecurity & Forensics',
    pixelIcon: 'medal',
    color: 'o',
    detail: 'Secured 2nd rank in Round 2 of the university Capture The Flag competition. Solved forensics, reverse engineering, cryptography, and web exploitation challenges.',
    spotlightTitle: 'LinkedIn Spotlight · Yashwant Tripathi',
    spotlightBody: 'Secured 2nd Rank in Round 2 of the University CTF Cybersecurity & Forensics Challenge.',
    linkLabel: 'View on LinkedIn',
    linkUrl: 'https://www.linkedin.com/in/yashwant-tripathi-lu',
    linkPlatform: 'linkedin'
  },
  {
    type: 'LINKEDIN FEATURED CONCEPT',
    title: 'FasalSetu · AI Kaushal Build',
    sub: 'Hindi-First AI Tooling (In Development)',
    pixelIcon: 'wheat',
    color: 'y',
    detail: 'FasalSetu is a Hindi-first AI assistant concept for Indian farmers, featured on LinkedIn as an AI Kaushal build. Currently in the development phase.',
    spotlightTitle: 'LinkedIn Spotlight · Yashwant Tripathi',
    spotlightBody: 'Featured LinkedIn Project #1: FasalSetu — bringing accessible Hindi-first AI tooling to farmers (in development).',
    linkLabel: 'View on LinkedIn',
    linkUrl: 'https://www.linkedin.com/in/yashwant-tripathi-lu',
    linkPlatform: 'linkedin'
  },
  {
    type: 'GITHUB FEATURED PROJECT',
    title: 'CloudGuard · Security Scanner',
    sub: 'Offline AWS-Style Security-Group Analyzer',
    pixelIcon: 'shield',
    color: 'v',
    detail: 'CloudGuard analyses simulated AWS-style security-group JSON offline, flagging open IPv4/IPv6 access and risky ports with severity levels and remediation guidance.',
    spotlightTitle: 'GitHub Repository · @yashwanttripathi1024/CloudGuard',
    spotlightBody: 'Open-source Python security-group JSON analyzer with severity levels, HTML/JSON reports, and automated Pytest suite.',
    linkLabel: 'View on GitHub',
    linkUrl: 'https://github.com/yashwanttripathi1024/CloudGuard',
    linkPlatform: 'github'
  }
];

export const ABOUT_STATS: Array<{
  num: string;
  label: string;
  list: string;
  peek: string;
  pixelIcon: PixelIconName;
}> = [
  {
    num: '05',
    label: 'ACTIVE & SHIPPED PROJECTS',
    list: 'CloudGuard, CivicLens (shipped) · ThreatLens, FasalSetu, CampusLoop (in dev)',
    peek: '2 shipped open-source repositories (CloudGuard & CivicLens) + 3 projects currently in development (ThreatLens, FasalSetu & CampusLoop).',
    pixelIcon: 'layers'
  },
  {
    num: '02',
    label: 'COMPETITIONS',
    list: 'CTF Round 2 (2nd Rank), Bihar Cyber Hackathon 2026',
    peek: 'Competition record: 2nd Rank in University CTF Round 2 & Shortlisted at Bihar Police Cyber Hackathon 2026 (Team CH26-79SF).',
    pixelIcon: 'trophy'
  },
  {
    num: '03',
    label: 'FOCUS AREAS',
    list: 'Security Engineering, OSINT & Digital Forensics, Applied AI',
    peek: 'Core focus: offline security scanners, chain-of-custody OSINT evidence mapping, and Hindi-first / civic AI platforms.',
    pixelIcon: 'compass'
  }
];

export const IMPACTS = [
  {
    name: 'CloudGuard',
    icon: 'shield' as PixelIconName,
    problem: 'Risky security-group rules (open to the world, exposed ports) are easy to miss in raw JSON.',
    stack: 'Python, JSON, Pytest, HTML reports',
    outcome: 'Shipped on GitHub: severity-ranked findings with remediation as JSON and searchable HTML.'
  },
  {
    name: 'CivicLens',
    icon: 'megaphone' as PixelIconName,
    problem: 'Public complaints get mis-routed and SLAs slip without visibility.',
    stack: 'Python, FastAPI, SQLite, REST APIs, YouTube Data API',
    outcome: 'Shipped on GitHub & Shortlisted at Bihar Cyber Hackathon 2026 (Team CH26-79SF).'
  },
  {
    name: 'ThreatLens',
    icon: 'radar' as PixelIconName,
    problem: 'OSINT findings are scattered with no chain-of-custody or evidence linking.',
    stack: 'Python, FastAPI, vanilla JS frontend (In Development)',
    outcome: 'In Development: links IPs, domains and emails with provenance so every finding traces to its source.'
  },
  {
    name: 'FasalSetu',
    icon: 'wheat' as PixelIconName,
    problem: 'Farmers lack a Hindi-first way to see mandi price advice.',
    stack: 'Python, AI, Hindi-first UI (In Development)',
    outcome: 'In Development: mandi advisory concept for Uttar Pradesh farmers (Saarthi AI).'
  },
  {
    name: 'CampusLoop',
    icon: 'bag' as PixelIconName,
    problem: 'Students have no trusted way to sell and rent items on campus.',
    stack: 'Python, Flask, SQLAlchemy, SQLite (In Development)',
    outcome: 'In Development: listings, booking requests, payment status and OTP pickup/return flows.'
  }
];

export const ROLES: Array<{
  name: string;
  icon: PixelIconName;
  pitch: string;
  brief: [string, string][];
  route: [string, string][];
}> = [
  {
    name: 'Recruiter',
    icon: 'briefcase',
    pitch: 'BCA Cybersecurity & Digital Forensics student at University of Lucknow with shipped repos (CloudGuard, CivicLens) and active builds (ThreatLens, FasalSetu, CampusLoop), 2nd rank in CTF Round 2, and shortlisted at Bihar Cyber Hackathon 2026.',
    brief: [
      ['Stack', 'Python, FastAPI, Flask, JavaScript, SQLite'],
      ['Focus', 'Security-config analysis, OSINT, full-stack web & AI'],
      ['Wins', '2nd Rank CTF Round 2, Bihar Hackathon shortlist']
    ],
    route: [
      ['Inspect core identity & degree', 'whoami'],
      ['Check full skill breakdown', 'skills'],
      ['See shipped & in-dev projects', 'projects'],
      ['Review competition & hackathon wins', 'hackathons']
    ]
  },
  {
    name: 'Fellow Builder',
    icon: 'code',
    pitch: 'I write Python tools for security and OSINT alongside full-stack web apps. CloudGuard and CivicLens are live on GitHub, while ThreatLens, FasalSetu, and CampusLoop are actively in development.',
    brief: [
      ['Tools', 'Python + FastAPI / Flask REST APIs'],
      ['DBs', 'SQLite, SQLAlchemy, SQL basics'],
      ['Design', 'Offline-first, evidence-linked architecture']
    ],
    route: [
      ['Inspect my daily dev & security tools', 'uses'],
      ['List technical stack & proof', 'skills'],
      ['Check active builds right now', 'now'],
      ['Test the launchpad animation', 'launch']
    ]
  },
  {
    name: 'Professor',
    icon: 'cap',
    pitch: 'BCA student focusing on applied cybersecurity and digital forensics. Projects emphasize chain-of-custody tracking, reproducible evidence trails, and structured engineering documentation.',
    brief: [
      ['Coursework', 'Digital Forensics, Network Security, Linux (WSL)'],
      ['Research', 'OSINT correlation & civic NLP classification'],
      ['Method', 'Evidence-first, structured, documented']
    ],
    route: [
      ['Read verified academic profile', 'whoami'],
      ['Inspect project research summary', 'projects'],
      ['Review CTF & hackathon record', 'hackathons'],
      ['View contact & GitHub links', 'contact']
    ]
  },
  {
    name: 'Collaborator',
    icon: 'handshake',
    pitch: 'Looking for a hackathon teammate or open-source contributor? I bring full-stack web speed, Python backends, security tooling, OSINT workflows, and experience shipping under tight deadlines.',
    brief: [
      ['Strengths', '72h hackathon prototyping & security design'],
      ['Status', 'Open to hackathons & remote collabs'],
      ['Contact', 'yashwanttripathi001@gmail.com']
    ],
    route: [
      ['See hackathon & CTF track record', 'hackathons'],
      ['Check what I am building now', 'now'],
      ['Explore stack & web skills', 'skills'],
      ['Grab email, GitHub & LinkedIn', 'contact']
    ]
  }
];

export const TERMINAL_CMDS: Record<string, string> = {
  help: 'Commands: whoami · skills · projects · hackathons · now · uses · resume · launch · contact · clear',
  whoami: 'Yashwant Tripathi · BCA Cybersecurity & Digital Forensics · University of Lucknow',
  skills: 'Full-stack web (Flask, FastAPI, JS) · Hackathon teamwork · Python · SQLite · Security-config analysis · Digital Forensics · Git',
  projects: 'Shipped: CloudGuard (security scanner), CivicLens (grievance AI) · In Development: ThreatLens, FasalSetu, CampusLoop',
  hackathons: '2nd Rank CTF Round 2 · Shortlisted Bihar Cyber Hackathon 2026 (Team CH26-79SF, CivicLens)',
  now: 'Finishing BCA · Developing ThreatLens, FasalSetu & CampusLoop · Open to security & AI internships',
  uses: 'VS Code · Python · FastAPI · Flask · Git/GitHub · Pytest · Linux (WSL)',
  resume: 'Downloading Yashwant_Tripathi_Resume.pdf...',
  contact: 'yashwanttripathi001@gmail.com · GitHub @yashwanttripathi1024 · LinkedIn /in/yashwant-tripathi-lu · IG @want._.yash'
};

export const SKILLS: Array<{
  cat: string;
  icon: PixelIconName;
  items: string[];
  projects: string[];
}> = [
  { cat: 'Full-Stack Web', icon: 'code', items: ['HTML5', 'CSS3', 'JavaScript', 'Flask', 'FastAPI', 'REST APIs'], projects: ['CivicLens', 'CampusLoop (In Dev)', 'This portfolio'] },
  { cat: 'Hackathons & Teamwork', icon: 'trophy', items: ['Team delivery', 'API integration', 'Rapid prototyping', 'Git & GitHub'], projects: ['Bihar Cyber Hackathon (Shortlisted)', 'CivicLens'] },
  { cat: 'Python & Data', icon: 'cpu', items: ['Python', 'SQL basics', 'JSON', 'SQLite', 'SQLAlchemy'], projects: ['CloudGuard', 'CampusLoop (In Dev)', 'Python utilities'] },
  { cat: 'Security Analysis', icon: 'shield', items: ['Security-group rules', 'Exposure detection', 'Risky ports', 'Severity & remediation'], projects: ['CloudGuard'] },
  { cat: 'Forensics & OSINT', icon: 'radar', items: ['Digital forensics', 'Chain of custody', 'Evidence linking'], projects: ['ThreatLens (In Dev)', 'BCA specialisation'] },
  { cat: 'Testing & Tooling', icon: 'bolt', items: ['Pytest', 'unittest', 'Linux (WSL)', 'Git'], projects: ['CloudGuard', 'CivicLens'] }
];

export const ROAD_ITEMS: Array<{
  skill: string;
  status: string;
  icon: PixelIconName;
  desc: string;
}> = [
  { skill: 'Digital Forensics', status: 'In Development', icon: 'radar', desc: 'Evidence handling and chain-of-custody ideas, applied while designing ThreatLens.' },
  { skill: 'Deeper Full-Stack', status: 'In Development', icon: 'layers', desc: 'Accounts, bookings, payment status and OTP flows in CampusLoop.' },
  { skill: 'Test Coverage', status: 'Next', icon: 'check', desc: 'Extending Pytest and unittest suites across every project.' }
];

export const WRITES = [
  {
    title: 'Why CloudGuard Runs Locally',
    date: 'ENGINEERING NOTE · CLOUDGUARD',
    body: 'Auditing needs no cloud credentials when the input is exported security-group JSON. CloudGuard flags rules open to the whole internet, ranks them by severity, and ships a fix suggestion with each finding.'
  },
  {
    title: 'What a Hackathon Sprint Taught Me',
    date: 'TEAM LESSON · CIVICLENS',
    body: 'CivicLens only worked once intake, categories, department assignment and SLA tracking shared one status history. Agreeing on that data shape early let four people build in parallel.'
  },
  {
    title: 'Designing OTP Pickup in CampusLoop',
    date: 'DESIGN NOTE · CAMPUSLOOP (IN DEV)',
    body: 'Rentals fail at handover. Tying payment status to an OTP checked at pickup and again at return gives both sides proof the item changed hands.'
  }
];
