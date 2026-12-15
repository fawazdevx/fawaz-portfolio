export const profile = {
  name: "Fawaz Oyebode",
  fullName: "Fawaz Oyebode Akanni",
  roles: [
    "Backend Developer",
    "Web3 & Smart Contract Developer",
    "Security-minded Engineer",
  ],
  tagline:
    "I build production-grade backends, smart-contract-backed dApps, and automation tools that replace messy manual workflows.",
  location: "Lagos / Ibadan, Nigeria",
  email: "oyebodefawaz2020@gmail.com",
  twitterHandle: "fawazdevs",
  githubUser: "fawazdevx",
  resumeUrl: "/Fawaz_Oyebode_Software_CV.pdf",
  /** Drop a transparent cut-out photo at this path in /public to replace the placeholder. */
  portrait: "/portrait.webp",
  available: true,
  socials: {
    github: "https://github.com/fawazdevx",
    linkedin: "https://linkedin.com/in/fawazoyebode",
    twitter: "https://x.com/fawazdevs",
    website: "https://fawazoyebode.tech",
  },
};

export const about = {
  summary:
    "Backend-focused software developer with hands-on experience shipping automation tools and full-stack Web3 applications. I design modular, secure backends, REST APIs, auth, validation, and smart-contract-backed dApps across the stack, from PyQt5 desktop tooling to React frontends and Solidity / Motoko contracts.",
  focus: [
    {
      title: "Web3",
      detail: "Solidity, Motoko (ICP), USDC settlement, upgradeable contracts",
      proof: "Nexora · Fundarc",
    },
    {
      title: "Backend & Automation",
      detail:
        "Python, REST APIs, auth & validation, template-driven generation",
      proof: "TelescriptGenius",
    },
    {
      title: "Security",
      detail: "Secure software design, auth flows, key management",
      proof: "Google Cybersecurity certified",
    },
    {
      title: "Game Dev Tooling",
      detail: "Unreal Engine plugin, Blueprint nodes, onchain game features",
      proof: "Arc UE Plugin",
    },
  ],
};

export type Project = {
  name: string;
  blurb: string;
  impact: string;
  stack: string[];
  tags: ("Web3" | "AI" | "Security" | "Game Dev" | "Backend" | "Mobile")[];
  github?: string;
  live?: string;
  featured?: boolean;
  preview:
    | { image: string; alt: string; gallery?: { image: string; alt: string }[] }
    | { flow: [string, string, string]; hue: number };
  notice?: string;
};

export const projects: Project[] = [
  {
    name: "Nexora",
    preview: {
      image: "/projects/nexorafi.webp",
      alt: "Nexora agent wallets and USDC application overview",
    },
    blurb:
      "Financial control layer for AI agents — agent wallets, Save/Earn vaults, and x402 payments with USDC settlement on the Arc network.",
    impact:
      "On-chain payment & settlement flows behind a wallet-connected dApp.",
    stack: ["React", "TypeScript", "Solidity", "USDC", "Arc"],
    tags: ["Web3", "AI"],
    github: "https://github.com/fawazdevx/Nexora",
    live: "https://nexorafi.app",
    featured: true,
  },
  {
    name: "ChainLearn",
    preview: { flow: ["Courses", "Assessment", "NFT diploma"], hue: 214 },
    blurb:
      "Decentralized LMS helping Web2 developers transition into Web3 via interactive courses, on-chain certifications, and NFT learning incentives.",
    impact: "Wallet-based auth, gamified learning, NFT certificates.",
    stack: ["React", "Solidity", "Web3", "NFT"],
    tags: ["Web3", "AI"],
  },
  {
    name: "Nexora x402 SDK",
    preview: { flow: ["HTTP 402", "Sign USDC", "Receipt"], hue: 260 },
    blurb:
      "TypeScript SDK for turning SaaS endpoints, games, and USDC apps into paid experiences with x402 payment requirements, verification, settlement, and receipts.",
    impact:
      "npm v0.4.0 · x402 v1/v2 · Express & Next.js middleware · Arc, Base, Arbitrum & BOT Chain · SaaS, subscriptions, game purchases and USDC apps.",
    stack: ["TypeScript", "x402", "USDC", "Express", "Next.js"],
    tags: ["Web3", "Backend", "AI"],
    github: "https://github.com/fawazdevx/Nexora/tree/master/sdk/x402",
    live: "https://www.npmjs.com/package/@nexorafi/x402",
    featured: true,
  },
  {
    name: "RecallForge",
    preview: {
      image: "/projects/recallforgeai.webp",
      alt: "RecallForge mentor, challenge and evaluator agents",
    },
    blurb:
      "AI cybersecurity tutor with persistent, user-owned memory. Three Claude agents (mentor, challenge, evaluator) generate adaptive Linux privilege-escalation labs; progress is anchored on-chain so the AI never forgets your weak areas.",
    impact:
      "Memory stored on Walrus as verifiable blobs, checkpoints on Sui testnet; non-custodial (users sign their own txs). Built for Sui Overflow · Walrus track.",
    stack: [
      "React",
      "TypeScript",
      "Sui Move",
      "Anthropic Claude",
      "Walrus",
      "Express",
    ],
    tags: ["AI", "Web3", "Security"],
    github: "https://github.com/fawazdevx/RecallForge",
    live: "https://recallforgeai.vercel.app",
    featured: true,
  },
  {
    name: "MatchPulse Arena",
    preview: {
      image: "/projects/matchpulsearena.webp",
      alt: "MatchPulse Arena live room and fan leaderboard",
    },
    notice: "Live data requires TxLINE setup on the server.",
    blurb:
      "World Cup second-screen fan game with live match data, market sentiment, no-money predictions, streaks, badges, and creator watch rooms.",
    impact:
      "Server-side TxLINE data proxy with SSE live updates, Solana wallet sign-in, persistent leaderboards, and embeddable Creator Cup widgets.",
    stack: [
      "Next.js",
      "TypeScript",
      "Solana",
      "TxLINE",
      "Prisma",
      "PostgreSQL",
    ],
    tags: ["Web3", "Backend", "Mobile"],
    github: "https://github.com/fawazdevx/MatchPulse-Arena",
    live: "https://matchpulsearena.vercel.app",
    featured: true,
  },
  {
    name: "Fundarc",
    preview: {
      image: "/projects/fundarc.webp",
      alt: "Fundarc crowdfunding and milestone voting landing page",
    },
    blurb:
      "Milestone-based crowdfunding dApp. Contributions held in smart-contract escrow and released only after contributor voting approves each milestone.",
    impact:
      "~300 campaigns to date on Arc testnet. Voting, refunds, transparency dashboards.",
    stack: ["Solidity", "React", "USDC", "Arc"],
    tags: ["Web3"],
    github: "https://github.com/fawazdevx/Fundarc",
    live: "https://fundarc.netlify.app",
    featured: true,
  },
  {
    name: "TelescriptGenius",
    preview: { flow: ["Site data", "Templates", "Scripts"], hue: 158 },
    blurb:
      "Python desktop tool that auto-generates LTE and 10G/Aviat site configuration scripts from reusable templates — replacing an error-prone manual workflow.",
    impact: "Generated 200+ site config scripts for telecom engineers.",
    stack: ["Python", "PyQt5", "PySide"],
    tags: ["Backend", "Security"],
    github: "https://github.com/fawazdevx/TelescriptGenius",
  },
  {
    name: "Arc UE Plugin",
    preview: { flow: ["Blueprint", "Express", "Contract"], hue: 191 },
    blurb:
      "Unreal Engine plugin + Node.js backend letting game devs add onchain USDC and NFT features through Blueprint nodes — no C++ required.",
    impact:
      "Blueprint-callable USDC/NFT nodes backed by Solidity + Express signing layer.",
    stack: ["C++", "Blueprint", "Solidity", "Node.js", "ethers"],
    tags: ["Game Dev", "Web3"],
    github: "https://github.com/fawazdevx/arc-unreal-plugin",
  },
  {
    name: "vaulTify",
    preview: { flow: ["Identity", "Motoko", "ICP wallet"], hue: 334 },
    blurb:
      "Decentralized wallet dApp on the Internet Computer using Motoko, with Internet Identity authentication.",
    impact: "Internet Identity auth, native ICP integration.",
    stack: ["Motoko", "ICP", "Internet Identity"],
    tags: ["Web3"],
    github: "https://github.com/fawazdevx/vaulTify",
  },
  {
    name: "VHTST",
    preview: { flow: ["Parameters", "Simulation", "Heat flow"], hue: 26 },
    blurb:
      "Interactive Python simulation tool modeling thermodynamic and heat-transfer concepts for educational use. Final-year research project.",
    impact: "Modular architecture and PyQt5 UI built for extensibility.",
    stack: ["Python", "PyQt5"],
    tags: ["Backend"],
    github: "https://github.com/fawazdevx/VHTST",
  },
  {
    name: "Lifeline",
    preview: { flow: ["Flutter", "Django API", "Care team"], hue: 350 },
    blurb:
      "Cross-platform emergency-response & healthcare app — handle emergencies, connect with healthcare professionals, and manage medical profiles. Built with a team for the GDSC Solution Challenge.",
    impact:
      "Backend developer on the Django/Python API; collaborated on the Flutter app.",
    stack: ["Flutter", "Dart", "Python", "Django"],
    tags: ["Mobile", "Backend"],
    github: "https://github.com/fawazdevx/lifeline",
  },
];

export type SkillCategory = {
  title: string;
  accent: "purple" | "cyan";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Web3 / Blockchain",
    accent: "purple",
    skills: [
      "Solidity",
      "Motoko (ICP)",
      "Foundry",
      "UUPS Upgradeable",
      "USDC / Stablecoins",
      "Wallet Integration",
      "IPFS",
      "Internet Identity",
    ],
  },
  {
    title: "Backend",
    accent: "cyan",
    skills: [
      "Python",
      "Node.js",
      "REST API Design",
      "Auth & Authorization",
      "Input Validation",
      "Modular Architecture",
      "Automation Systems",
    ],
  },
  {
    title: "Frontend",
    accent: "purple",
    skills: ["React", "Vite", "TypeScript", "Tailwind CSS", "Responsive dApps"],
  },
  {
    title: "Security",
    accent: "cyan",
    skills: [
      "Secure Software Design",
      "Secure Auth Flows",
      "Key Management",
      "Telecom Network Scripting",
      "Google Cybersecurity Cert",
    ],
  },
  {
    title: "Tools & Platforms",
    accent: "purple",
    skills: [
      "Git",
      "GitHub Actions (CI/CD)",
      "Linux",
      "PyQt5 / PySide",
      "Supabase",
      "SQL",
    ],
  },
  {
    title: "Languages",
    accent: "cyan",
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Solidity",
      "Motoko",
      "C++",
      "SQL",
    ],
  },
];

export type LogEntry = {
  date: string;
  title: string;
  detail: string;
  tag: string;
};

export const buildLog: LogEntry[] = [
  {
    date: "2026 Q2",
    title: "Built RecallForge",
    detail:
      "AI cybersecurity tutor with on-chain memory (Sui + Walrus). Built for Sui Overflow.",
    tag: "AI / Web3 / Security",
  },
  {
    date: "2026 Q2",
    title: "Shipped Nexora finance layer",
    detail: "Agent wallets + USDC settlement (x402) on Arc.",
    tag: "Web3 / AI",
  },
  {
    date: "2026 Q1",
    title: "Released Arc Unreal Engine plugin",
    detail: "Blueprint-callable onchain USDC & NFT nodes for game devs.",
    tag: "Game Dev",
  },
  {
    date: "2026 Q2",
    title: "Launched Fundarc",
    detail: "Milestone escrow crowdfunding — ~300 campaigns on testnet.",
    tag: "Web3",
  },
  {
    date: "2024 Q3",
    title: "Building ChainLearn MVP",
    detail: "Decentralized LMS with wallet auth and NFT certifications.",
    tag: "Web3 / EdTech",
  },
  {
    date: "2023 – 2026",
    title: "TelescriptGenius in production",
    detail:
      "200+ telecom config scripts generated; secure auth + validation engine.",
    tag: "Backend / Automation",
  },
  {
    date: "2023",
    title: "Contributed backend to Lifeline",
    detail:
      "Django/Python API for a healthcare & emergency-response app — GDSC Solution Challenge (team).",
    tag: "Backend / Mobile",
  },
];

export const certifications = [
  "Google Cybersecurity Professional Certificate — 2024",
  "3MTT Software Development Certificate — 2025",
  "CS50: Introduction to Programming with Python — Harvard / edX",
  "Web3 Development (ICP / Blockchain) — Motoko & smart contracts",
  "Unreal Engine Game Development — Epic Games",
];

export const stats = [
  { value: "10+", label: "Projects shipped" },
  { value: "3+", label: "Years building" },
  { value: "6", label: "Chains deployed on" },
];

/** Networks and platforms shown in the "Built on" strip under the hero. */
export const builtOn = [
  "Arc",
  "Sui",
  "Walrus",
  "Solana",
  "Internet Computer",
  "Base",
  "Arbitrum",
  "Unreal Engine",
];

export type Service = { title: string; detail: string };

export const services: Service[] = [
  {
    title: "Backend & API development",
    detail:
      "REST APIs with authentication, input validation and usage-based payments for SaaS products.",
  },
  {
    title: "Smart contracts",
    detail:
      "Solidity and Motoko contracts: escrow, vaults, upgradeable (UUPS) deployments and test suites.",
  },
  {
    title: "Web3 payments",
    detail:
      "USDC settlement, x402 paywalls, wallet connection and receipts wired into your product.",
  },
  {
    title: "Full-stack dApps",
    detail:
      "React / Next.js frontends connected to contracts and backends, from MVP to launch.",
  },
  {
    title: "AI agent tooling",
    detail:
      "Claude-powered agents with tools, memory and controlled spending for real workflows.",
  },
  {
    title: "Automation & scripting",
    detail:
      "Python tools that turn repetitive manual work into a repeatable, validated process.",
  },
  {
    title: "Security review",
    detail:
      "Auth flows, key management and secure-by-default design checks for your app.",
  },
  {
    title: "Game dev integrations",
    detail:
      "Onchain features for Unreal Engine games through Blueprint-callable nodes.",
  },
];

export const processSteps = [
  {
    title: "Discover",
    detail: "We pin down the problem, users and constraints before any code.",
  },
  {
    title: "Design",
    detail: "Architecture, contracts and data model agreed up front, in writing.",
  },
  {
    title: "Build",
    detail: "Small, reviewable milestones with a live preview you can click.",
  },
  {
    title: "Ship",
    detail: "Deployed, documented and handed over, with support after launch.",
  },
];

export type Review = {
  quote: string;
  body: string;
  name: string;
  role: string;
  tags: string[];
};

/**
 * Real client or teammate reviews only. The Reviews section shows an
 * invitation to leave one until this list has entries.
 */
export const reviews: Review[] = [];
