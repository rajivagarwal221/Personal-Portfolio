export interface Experience {
  title: string;
  company: string;
  date: string;
  icon: string;
  align: 'left' | 'right';
  description?: string;
}

export interface Project {
  name: string;
  type: string;
  year: string;
  desc: string;
  /** Real screenshot of the live build (public/projects) or a project render. */
  img?: string;
  live?: string;
  repo?: string;
  /** One-line proof point shown large on featured cards. */
  metric?: string;
  featured?: boolean;
  tags?: string[];
}

export interface Stat {
  label: string;
  value: string;
}

export const stats: Stat[] = [
  { label: 'ROLES HELD', value: '10 ACROSS 8 ORGS' },
  { label: 'PROJECTS BUILT', value: '30+ · 15 LIVE' },
  { label: 'ON-TIME DELIVERY', value: '90%+ SPRINTS' },
  { label: 'PAGE LOAD', value: '−40% ONJI' },
];

export const experiences: Experience[] = [
  {
    title: 'Chief Operating Officer',
    company: '@ ONJI',
    date: 'AUG 2026 — PRESENT · REMOTE',
    icon: 'rocket_launch',
    align: 'right',
    description: 'Lead delivery for an 8-person engineering team at 90%+ on-time sprints and run technical hiring; hired 3 engineers. Built the intern management portal on Next.js 14 and Firebase.'
  },
  {
    title: 'Machine Learning Intern',
    company: '@ FLYRANK AI',
    date: 'JUL 2026 — SEP 2026 · REMOTE',
    icon: 'psychology',
    align: 'left',
    description: 'Built and evaluated LLM agent workflows for search-intelligence products — prompt design, retrieval tuning and evaluation.'
  },
  {
    title: 'Program Committee Head',
    company: '@ IEEE FCRIT',
    date: 'JUL 2026 — PRESENT · ON-SITE',
    icon: 'workspace_premium',
    align: 'right',
    description: 'Leading the student IEEE chapter programming committee at FCRIT, Navi Mumbai.'
  },
  {
    title: 'Jt. Technical Head',
    company: '@ AI & DEEP LEARNING CLUB, FCRIT',
    date: 'JUN 2026 — PRESENT · ON-SITE',
    icon: 'network_intelligence',
    align: 'left',
    description: 'Co-leading technical programming for the AI & Deep Learning student club. Built the website for Hack on Track 2026, a 24-hour national hackathon.'
  },
  {
    title: 'Full-stack Developer (Intern)',
    company: '@ AWAKENIQ',
    date: 'JUN 2026 — JUL 2026 · 2 MOS',
    icon: 'developer_mode',
    align: 'right',
    description: 'Built the student and parent portal for 200+ students as sole developer on a Node.js/Express API — auth, enrollment, attendance, feedback and Razorpay checkout. ~30% faster page response, weekly releases, zero critical regressions.'
  },
  {
    title: 'Scrum Master',
    company: '@ ONJI',
    date: 'DEC 2025 — SEP 2026 · REMOTE',
    icon: 'groups',
    align: 'left',
    description: 'End-to-end technical recruitment, standups, sprint planning, retrospectives. KPI tracking and structured feedback for a distributed eng team.'
  },
  {
    title: 'AI Intern',
    company: '@ INTERACTO AI SOLUTIONS',
    date: 'DEC 2025 — FEB 2026 · 3 MOS · PUNE',
    icon: 'smart_toy',
    align: 'right',
    description: 'Integrated core ML features into active production pipelines. Stack: Python, Git.'
  },
  {
    title: 'NSS Volunteer',
    company: '@ NSS FCRIT',
    date: 'JUL 2025 — PRESENT · 1 YR 4 MOS',
    icon: 'volunteer_activism',
    align: 'left',
    description: 'National Service Scheme community engagement at FCRIT.'
  },
  {
    title: 'Web Developer (Intern)',
    company: '@ ONJI',
    date: 'MAY 2025 — AUG 2025 · 4 MOS · REMOTE',
    icon: 'code',
    align: 'right',
    description: 'Built responsive React interfaces (+22% mobile engagement). Lazy loading + code-splitting cut page load −40%. Figma handoff workflow cut design→dev time −35%.'
  },
  {
    title: 'Finance & Sponsorship Head',
    company: '@ AGNEL CYBER CELL',
    date: 'JUN 2025 — JUN 2026 · 1 YR 1 MO · ON-SITE',
    icon: 'account_balance',
    align: 'left',
    description: 'Owned sponsorship outreach and finance for the student cybersecurity cell.'
  },
];

const GH = 'https://github.com/rajivagarwal221/';

export const projects: Project[] = [
  // ─── FEATURED: pinned, stacking full-width cards ─────────────────────────
  {
    name: 'TRADELINE',
    type: 'BLOCKCHAIN FORENSICS / 3D',
    year: '2026',
    desc: 'Air-gapped Bitcoin forensics workstation, built solo for a Smart India Hackathon problem. A 120-tree Isolation Forest and 6 behavioural detectors in pure TypeScript, rendered as a WebGL 3D entity graph, with zero outbound network calls.',
    img: '/projects/tradeline.webp',
    live: 'https://tradeline-psi.vercel.app/',
    repo: GH + 'SIH-project-',
    metric: '0 network calls · 120-tree Isolation Forest',
    featured: true,
    tags: ['TypeScript', 'React', 'Three.js', 'Isolation Forest'],
  },
  {
    name: 'Yojana-Sarthi',
    type: 'CIVIC AI / RAG',
    year: '2026',
    desc: 'Civic platform in English, Hindi and Marathi: photo and location complaint filing, status tracking, a staff triage queue, and a RAG scheme finder that gives source-cited eligibility answers over 85 Maharashtra schemes.',
    img: '/projects/citizen.webp',
    live: 'https://citizen-app-xi.vercel.app/',
    repo: GH + 'Yojana-Sarthi',
    metric: '85 schemes · 3 languages · cited answers',
    featured: true,
    tags: ['React', 'Supabase', 'FastAPI', 'FAISS', 'Gemini'],
  },
  {
    name: 'Rocket-Land',
    type: 'GUIDANCE & CONTROL / RL',
    year: '2026',
    desc: 'Lands a gimballed rocket on a pad in a MuJoCo 6-DOF simulation using only the 16 sensor values a real vehicle has, with wind, gusts, engine lag, sensor delay and noise all switched on. Classical guidance beat learned SAC policies once both were tested. 2-person team.',
    img: '/rocket-land.jpg',
    repo: GH + 'Rocket-Land',
    metric: '99.3% precise landings · 754 held-out flights',
    featured: true,
    tags: ['Python', 'MuJoCo', 'PyTorch', 'SAC', 'Blender'],
  },
  {
    name: 'Vocalize',
    type: 'COMPUTER VISION / CNN',
    year: '2025',
    desc: '29-class ASL sign recognition running in the browser: a CNN with MediaPipe hand landmarks and OpenCV processing, fast enough that signing feels like conversation, plus a sentence-building chatbot.',
    img: '/projects/vocalize.webp',
    live: 'https://asl-sign-recognition-alpha.vercel.app/',
    repo: GH + 'ASL---Vocalize',
    metric: '94%+ val accuracy · <50 ms per frame',
    featured: true,
    tags: ['TensorFlow.js', 'MediaPipe', 'OpenCV', 'CNN'],
  },
  {
    name: 'AHAAR',
    type: 'COMPUTER VISION / FOOD',
    year: '2026',
    desc: 'Fridge-to-recipe kitchen assistant. A YOLOv11 ingredient detector trained on a 218-class Indian food manifest, served by FastAPI behind an 8-page React app. 3-person academic project.',
    img: '/projects/aahar.webp',
    live: 'https://aahar-six.vercel.app/',
    repo: GH + 'Aahar-Kitchen-System',
    metric: '0.96 mAP50 · 218 food classes',
    featured: true,
    tags: ['YOLOv11', 'FastAPI', 'React', 'TypeScript'],
  },
  {
    name: 'Aakash Enterprises',
    type: 'CLIENT ERP',
    year: '2026',
    desc: "Sales and inventory platform that replaced a real business's spreadsheet workflow: customers, stock and transactions over a REST API, with an OpenAPI spec that generates typed React Query hooks.",
    img: '/projects/aakash.webp',
    live: 'https://aakash-enterprises-frontend.vercel.app/',
    repo: GH + 'Aakash-Enterprises',
    metric: '85 commits · 8 normalised Postgres tables',
    featured: true,
    tags: ['Express 5', 'PostgreSQL', 'OpenAPI', 'React Query'],
  },
  {
    name: 'PacPay',
    type: 'FINTECH / PWA',
    year: '2026',
    desc: 'Gamified finance PWA for students: earn XP, clear missions and climb leaderboards against your own spending. A Gemini coach reads rank, XP and behaviour score to give advice. SplitSmart adds UPI bill-splitting on top.',
    img: '/projects/pacpay.webp',
    live: 'https://pacpay.vercel.app/',
    repo: GH + 'PacPay',
    metric: 'XP · missions · Gemini AI coach',
    featured: true,
    tags: ['Next.js', 'Firebase', 'Gemini', 'PWA'],
  },

  // ─── MORE WORK: hover index ──────────────────────────────────────────────
  {
    name: 'M.O.N.D.A.Y.',
    type: 'AI VOICE AGENT',
    year: '2026',
    desc: 'Laptop voice assistant with a holographic Three.js face. Routes every request to the cheapest model lane that can do it well: a local model, free APIs, an everyday agent brain, and frontier tools only when needed.',
    repo: GH + 'Monday-AI',
    tags: ['Node.js', 'React', 'Three.js', 'GLSL', 'Agents'],
  },
  {
    name: 'Awaken IQ',
    type: 'CLIENT PORTAL / PAYMENTS',
    year: '2026',
    desc: 'Marketing site, student and parent portal and admin console for a Navi Mumbai learning centre: course enrolment, Razorpay checkout with server-side signature checks and webhooks, attendance, feedback and live Zoom classes.',
    repo: GH + 'Awaken-IQ',
    tags: ['Node.js', 'Express', 'Razorpay', 'Role-based access'],
  },
  {
    name: 'Squaredec Interiors',
    type: 'CLIENT WEBSITE',
    year: '2026',
    desc: 'Website for a civil and interior contractor with 25 years of work across Mumbai, Thane and Navi Mumbai: services, a 127+ project portfolio, clients, process and quote requests.',
    img: '/projects/squaredec.webp',
    live: 'https://squaredec-project.vercel.app/',
    tags: ['TanStack Start', 'React', 'TypeScript', 'Tailwind'],
  },
  {
    name: 'AI EXPO',
    type: '3D HACKATHON PLATFORM',
    year: '2026',
    desc: 'Subway-runner themed hackathon platform in 3D: five-step registration with a custom runner avatar, crew codes to form teams, and a QR hack pass. 66 automated tests.',
    repo: GH + 'AI-EXPO-Hackathon',
    tags: ['React 19', 'React Three Fiber', 'Zustand', 'Vitest'],
  },
  {
    name: 'SplitSmart',
    type: 'FINTECH / UPI',
    year: '2026',
    desc: 'Bill splitting inside the PacPay game: groups, expenses, a debt simplifier that finds the fewest payments, and one-tap UPI settle-up links and QR codes.',
    img: '/projects/splitsmart.webp',
    live: 'https://split-smart-2.vercel.app/',
    repo: GH + 'SplitSmart',
    tags: ['Next.js', 'Zustand', 'Firebase', 'UPI'],
  },
  {
    name: 'LuxeCity AI Glow',
    type: 'AI BUILDATHON',
    year: '2026',
    desc: 'Luxury salon discovery for Mumbai with an AI beauty advisor, an AI stylist matchmaker and live Google Places search.',
    img: '/projects/luxecity.webp',
    live: 'https://mumbai-luxe.vercel.app/',
    repo: GH + 'AI-Buildathon',
    tags: ['React 19', 'Vite', 'Firebase', 'Places API'],
  },
  {
    name: 'Hush',
    type: 'AI PRODUCTIVITY',
    year: '2026',
    desc: 'Local-first AI to-do app: voice or natural-language capture, an agent that works on tasks and asks for review, list, board and calendar views, and a command palette.',
    img: '/projects/hush.webp',
    live: 'https://monday-cyan.vercel.app/',
    repo: GH + 'Monday',
    tags: ['React', 'TypeScript', 'Dexie', 'Framer Motion'],
  },
  {
    name: 'Sidhi Florals',
    type: 'CLIENT POS / PWA',
    year: '2026',
    desc: 'Billing, inventory and bouquet management for a working flower shop: custom bouquet builder, stock and margins, customer credit, five sales reports and WhatsApp receipts.',
    img: '/projects/sidhi.webp',
    live: 'https://sidhi-florals.vercel.app/',
    repo: GH + 'Sidhi-Florals',
    tags: ['TypeScript', 'PWA', 'Reports'],
  },
  {
    name: 'Flora',
    type: 'FLUTTER APP',
    year: '2026',
    desc: 'Flutter version of the flower-shop system for Android and web: Firestore transactions for billing, reorder proposals and seven-day demand ranges.',
    live: 'https://floraflutter.vercel.app/',
    repo: GH + 'flora-flutter',
    tags: ['Flutter', 'Dart', 'Firestore'],
  },
  {
    name: 'Aquapure',
    type: 'WATER INTELLIGENCE',
    year: '2025',
    desc: 'Water-quality intelligence platform pulling live USGS and EPA datasets for real-time telemetry and pathogen tracking.',
    img: '/projects/aquapure.webp',
    live: 'https://aquacare-final.vercel.app/',
    repo: GH + 'Aquapure',
    tags: ['TypeScript', 'USGS', 'EPA'],
  },
  {
    name: 'GeoResearch Pipeline',
    type: 'AI RESEARCH AGENT',
    year: '2026',
    desc: 'One command runs web research, a cross-reference audit, a YouTube script and an IEEE LaTeX paper, on free-tier models.',
    img: '/projects/georesearch.webp',
    live: 'https://research-website-peach-six.vercel.app/',
    repo: GH + 'Research-Website',
    tags: ['Python', 'Gemini', 'Groq', 'Tavily'],
  },
  {
    name: 'Financial Agent Planner',
    type: 'AI FINANCE AGENT',
    year: '2026',
    desc: 'AI financial advisor chat for students that answers from your own profile, goals and spending, with live stock quotes and a local-model fallback.',
    repo: GH + 'Financial-Agent-Planner',
    tags: ['Gemini', 'Finnhub', 'Firebase', 'Ollama'],
  },
  {
    name: 'Smart Agri IoT',
    type: 'IOT / AGTECH',
    year: '2025',
    desc: 'Agricultural monitoring with sensor telemetry, dashboards and automated advisories for small-plot farming.',
    img: '/projects/agri.webp',
    live: 'https://smart-iot-agricultural-system.vercel.app/',
    repo: GH + 'Smart-IOT-Based-Agricultural-System',
    tags: ['IoT', 'Sensors', 'Dashboards'],
  },
  {
    name: 'Jarvis AI',
    type: 'LOCAL AI DEV STACK',
    year: '2026',
    desc: 'Fully local, free AI coding stack: DeepSeek writes and Qwen reviews behind one OpenAI-compatible LiteLLM endpoint for VS Code and Aider.',
    repo: GH + 'Jarvis-ai',
    tags: ['Ollama', 'LiteLLM', 'Aider'],
  },
  {
    name: 'Attention Lab',
    type: 'ML FROM SCRATCH',
    year: '2025',
    desc: 'Transformer mechanisms implemented in pure NumPy without autograd, plus an in-browser lab for attention heatmaps and positional encodings.',
    repo: GH + 'Attention-Is-All-You-Need-Implementation',
    tags: ['NumPy', 'Transformers', 'Visualisation'],
  },
  {
    name: 'College IMS Portal',
    type: 'LARAVEL',
    year: '2026',
    desc: 'Information management system for a college: student registration, profiles and an admin view, built on Laravel.',
    repo: GH + 'College-IMS-Portal',
    tags: ['PHP', 'Laravel', 'Blade'],
  },
  {
    name: 'MedSync',
    type: 'LARAVEL',
    year: '2026',
    desc: 'Patient management system with authentication, a searchable patient directory and full record CRUD.',
    repo: GH + 'First-PHP-project',
    tags: ['PHP', 'Laravel Breeze', 'Tailwind'],
  },
];

export const techStack: string[] = [
  // Core web
  'REACT', 'NEXT.JS', 'TYPESCRIPT', 'TAILWIND', 'VITE',
  // Backend
  'NODE.JS', 'EXPRESS', 'FASTAPI', 'FLASK', 'PYTHON',
  // Data
  'POSTGRESQL', 'SUPABASE', 'FIREBASE',
  // ML / AI
  'PYTORCH', 'TENSORFLOW', 'KERAS', 'YOLO', 'STABLE-BASELINES3',
  'SCIKIT-LEARN', 'OPENCV', 'MEDIAPIPE',
  'GEMINI API', 'FAISS', 'RAG', 'LANGGRAPH',
  // 3D / mobile
  'THREE.JS', 'FLUTTER', 'DART', 'PWA',
  // Workflow
  'DOCKER', 'FIGMA', 'GIT', 'VERCEL', 'POWER BI', 'BLADE / PHP', 'AGILE',
];

export const narrativePillars = {
  tagline: 'Full-stack engineer who builds AI into products, not onto them.',
  statement: 'I build AI into products, not onto them. 30+ projects built, 15 of them live, across forensics, computer vision, RAG, reinforcement learning and agents, from model to interface.',
  threads: [
    'Shipping cadence > perfection — 30+ projects built, 15 live, sub-month build-ship cycles.',
    'Range — web, mobile, reinforcement learning, computer vision, RAG, agents, forensics.',
    'From-scratch literacy — Transformer impl + CNN from scratch, not just an API-glue dev.',
  ],
};
