export type ProjectCategory = "All" | "Systems" | "Full-Stack" | "Angular" | "Mobile";

export interface DemoAccount {
  role: string;
  email: string;
  password: string;
}

export interface PortfolioProject {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  architectureNote: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  /** Fill these in once each Vercel frontend / Render backend is live */
  liveUrl?: string;
  apiHealthUrl?: string;
  apiDocsUrl?: string;
  accent: string;
  demoAccounts: DemoAccount[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  product?: string;
  bullets: string[];
}

export const PROFILE = {
  name: "Sairaj Shinde",
  handle: "sairajshinde",
  role: "Full Stack Developer • 3+ Years Experience",
  location: "Mumbai, India (Open to Relocate)",
  phone: "+91 8928607771",
  email: "shindesairaj13@gmail.com",
  githubUrl: "https://github.com/sairajshinde",
  linkedinUrl: "https://linkedin.com/in/sairaj-shinde-99930821a",
  leetcodeUrl: "https://leetcode.com/u/shindesairaj13",
  summary:
    "Full Stack Developer with 3 years 4 months of experience building enterprise web and cross-platform mobile applications with Angular, React, React Native (Expo), Node.js, Express.js, TypeScript, MySQL, and MongoDB — plus AI-powered workflows with Gemini AI APIs.",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "STULZ India",
    role: "Full Stack Developer",
    period: "Aug 2025 – Present",
    location: "Mumbai, India",
    product: "ONESELECT (ONS)",
    bullets: [
      "Engineer and maintain enterprise full-stack features for ONESELECT (ONS), an industrial cooling configuration platform built with Angular, Node.js, Express.js, and MySQL.",
      "Architect modular RESTful APIs and reusable Angular components with RxJS to streamline multi-step equipment configuration and business workflows.",
      "Built an AI-powered SQL Assistant using the Gemini AI API to convert natural-language prompts into executable SQL with server-side schema validation and read-only execution guards.",
      "Engineered backend calculation logic and dynamic pricing rules for the Product Costing Module, improving query speed through SQL restructuring, indexing, and execution-plan analysis.",
      "Implemented custom Google Analytics 4 (GA4) event instrumentation and resolved production defects with QA and Product Owners across Agile release cycles.",
    ],
  },
  {
    company: "JDS Pvt. Ltd.",
    role: "Junior Software Programmer (Full Stack)",
    period: "Aug 2023 – Mar 2025",
    location: "Mumbai, India",
    product: "JiBe Shipping ERP",
    bullets: [
      "Built and maintained core ERP modules for JiBe Shipping ERP (Crew Management, Vessel Management, Maintenance Management, and Reporting Dashboards) using Angular, Node.js, Express.js, and MySQL.",
      "Developed reusable Angular and PrimeNG UI components integrated with REST APIs to standardize Crew and Vessel operations.",
      "Diagnosed slow SQL queries and multi-table joins across production ERP databases, resolving high-priority defects and improving data retrieval reliability.",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Engineering (B.E.) in Information Technology",
  institution: "Shah & Anchor Kutchhi Engineering College, Mumbai University",
  period: "2019 – 2023",
};

/**
 * Single source of truth for all portfolio projects.
 * Add liveUrl / apiHealthUrl / apiDocsUrl as each app goes live on Vercel / Render.
 */
export const PROJECTS: PortfolioProject[] = [
  {
    id: "pulsequeue",
    name: "PulseQueue",
    tagline: "Distributed Job Queue & Webhook Reliability Platform",
    category: "Systems",
    description:
      "Background job orchestration console featuring idempotent enqueueing, exponential backoff retries with jitter, Dead-Letter Queue (DLQ) replay, and HMAC-SHA256 signed webhook deliveries.",
    architectureNote:
      "Angular 22 (zoneless + Signals) observability console talking to an Express/TypeScript API and atomic MongoDB polling worker, with optional Redis TLS caching and HTTP-only refresh token rotation.",
    highlights: [
      "Partial unique index on idempotencyKey prevents duplicate execution",
      "Atomic job claim loop respects per-queue concurrency and pause flags",
      "HMAC-SHA256 webhook signatures with secret rotation & live test pings",
      "24h throughput charts plus p50/p95 worker execution latency",
    ],
    stack: ["Angular 22", "TypeScript", "Express", "MongoDB", "Redis", "Tailwind v4"],
    githubUrl: "https://github.com/sairajshinde/PulseQueue",
    liveUrl: "https://pulse-queue-five.vercel.app",
    apiHealthUrl: "https://pulse-queue-five.vercel.app/api/health",
    apiDocsUrl: "https://pulse-queue-five.vercel.app/api-docs",
    accent: "from-[#122311] to-[#ad8820]",
    demoAccounts: [
      { role: "Admin", email: "admin@pulsequeue.io", password: "Password123!" },
      { role: "Operator", email: "operator@pulsequeue.io", password: "Password123!" },
      { role: "Viewer", email: "viewer@pulsequeue.io", password: "Password123!" },
    ],
  },
  {
    id: "distriflow",
    name: "DistriFlow",
    tagline: "B2B Dealer & Distributor ERP Portal",
    category: "Full-Stack",
    description:
      "Enterprise supply chain portal managing partner onboarding approvals, SKU inventory with low-stock alerts, spec sheet documents, ACID-transactional purchase orders, and 6-month revenue analytics.",
    architectureNote:
      "Layered Express + TypeScript backend (routes → controllers → services → repositories) over Sequelize/MySQL 8 (SSL-ready for TiDB Cloud) with Redis caching and an Angular 22 SPA.",
    highlights: [
      "Row-level FOR UPDATE inventory locks prevent race-condition overselling",
      "Controlled order workflow (pending → approved → shipped → delivered)",
      "Automatic stock restoration on order cancellation",
      "Role-scoped onboarding approval queue (Admin, Distributor, Dealer)",
    ],
    stack: ["Angular 22", "TypeScript", "Express", "MySQL", "Sequelize", "Redis", "Docker"],
    githubUrl: "https://github.com/sairajshinde/DistriFlow",
    liveUrl: "https://distriflow-cyan.vercel.app",
    apiHealthUrl: "https://distriflow-cyan.vercel.app/api/health",
    apiDocsUrl: "https://distriflow-cyan.vercel.app/api-docs",
    accent: "from-[#444f24] to-[#b6bbd9]",
    demoAccounts: [
      { role: "Admin", email: "admin@distriflow.io", password: "Password123!" },
      { role: "Distributor", email: "distributor@distriflow.io", password: "Password123!" },
      { role: "Dealer", email: "dealer@distriflow.io", password: "Password123!" },
    ],
  },
  {
    id: "scalecart",
    name: "ScaleCart",
    tagline: "High-Concurrency Flash-Sale Storefront",
    category: "Systems",
    description:
      "Modern e-commerce storefront designed for flash-sale traffic spikes, with conditional atomic stock reservation, compensation rollback, idempotent checkout, and cart/order management.",
    architectureNote:
      "Angular 22 + Tailwind v4 storefront connected to an Express/TypeScript API using MongoDB atomic findOneAndUpdate stock guards and optional Redis caching.",
    highlights: [
      "Conditional atomic stock decrement prevents overselling under concurrency",
      "Automatic compensation rollback if a subsequent cart line sells out",
      "Idempotent checkout keys block double orders on client retries",
      "Flash-sale filtering, slide-over cart drawer, and order history",
    ],
    stack: ["Angular 22", "TypeScript", "Express", "MongoDB", "Redis", "Tailwind v4"],
    githubUrl: "https://github.com/sairajshinde/ScaleCart",
    liveUrl: "https://scalecart-bice.vercel.app",
    apiHealthUrl: "https://scalecart-bice.vercel.app/api/health",
    apiDocsUrl: "https://scalecart-bice.vercel.app/api-docs",
    accent: "from-[#90844a] to-[#ad8820]",
    demoAccounts: [
      { role: "Customer", email: "customer@scalecart.io", password: "Password123!" },
      { role: "Admin", email: "admin@scalecart.io", password: "Password123!" },
    ],
  },
  {
    id: "vaultledger",
    name: "VaultLedger",
    tagline: "Atomic Peer-to-Peer Banking Ledger",
    category: "Full-Stack",
    description:
      "Full-stack banking and account transfer ledger refactored from legacy JavaScript into strict TypeScript with numeric balances, single-endpoint atomic debits, and audit-ready transfer references.",
    architectureNote:
      "React 19 Vite SPA backed by an Express/TypeScript MongoDB API enforcing conditional debits, compensating refunds on credit failure, and rotating HTTP-only JWT sessions.",
    highlights: [
      "Atomic conditional debit prevents overdrafts and negative balances",
      "Idempotency keys prevent duplicate transfers on network retries",
      "Full refactor from legacy CRA/JS eliminating hardcoded credentials",
      "Complete account directory and live transfer reference ledger",
    ],
    stack: ["React 19", "TypeScript", "Express", "MongoDB", "Tailwind v4"],
    githubUrl: "https://github.com/sairajshinde/VaultLedger",
    liveUrl: "https://vaultledger-psi.vercel.app",
    apiHealthUrl: "https://vaultledger-psi.vercel.app/api/health",
    apiDocsUrl: "https://vaultledger-psi.vercel.app/api-docs",
    accent: "from-[#212413] to-[#90844a]",
    demoAccounts: [
      { role: "Customer", email: "customer@vaultledger.io", password: "Password123!" },
      { role: "Admin", email: "admin@vaultledger.io", password: "Password123!" },
    ],
  },
  {
    id: "rent-o-gardener",
    name: "Rent-O-Gardener",
    tagline: "On-Demand Gardening Services Marketplace (Mobile)",
    category: "Mobile",
    description:
      "Cross-platform Expo React Native mobile app and Express/MongoDB API enabling customers to discover verified local gardeners, filter by city/specialty, book appointments, and submit ratings.",
    architectureNote:
      "Expo React Native TypeScript client with Axios JWT refresh interceptor paired with a Node.js + Express + Mongoose API featuring server-side booking totals and review aggregation.",
    highlights: [
      "Verified gardener search across city, specialty, and hourly rate",
      "Server-calculated booking totals and enforced status state machine",
      "Post-completion reviews auto-recompute average gardener rating",
      "RBAC scopes for Customer, Gardener, and Admin roles",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Express", "MongoDB"],
    githubUrl: "https://github.com/sairajshinde/Rent-O-Gardener",
    liveUrl: "https://rent-o-gardener.vercel.app/api-docs",
    apiHealthUrl: "https://rent-o-gardener.vercel.app/api/health",
    apiDocsUrl: "https://rent-o-gardener.vercel.app/api-docs",
    accent: "from-[#283618] via-[#606c38] to-[#a1a86f]",
    demoAccounts: [
      { role: "Customer", email: "customer@rentogardener.io", password: "Password123!" },
      { role: "Gardener", email: "gardener@rentogardener.io", password: "Password123!" },
      { role: "Admin", email: "admin@rentogardener.io", password: "Password123!" },
    ],
  },
  {
    id: "sprintsync",
    name: "SprintSync",
    tagline: "Team Task & Sprint Management Platform",
    category: "Angular",
    description:
      "Angular 18 + TypeScript task manager upgraded to a full-stack monorepo with assignee-scoped sprint tasks, priority tags, due dates, and an Express/MongoDB API.",
    architectureNote:
      "Angular 18 frontend using strict TypeScript paired with a clean Express + Mongoose REST API supporting JWT access/refresh rotation and Swagger docs.",
    highlights: [
      "Assignee-scoped tasks with status workflow (todo → in_progress → done)",
      "Priority levels, due date tracking, and clean team member switching",
      "Fixed legacy localStorage sync & colliding day-of-month task IDs",
      "Idempotent seed data and OpenAPI documentation at /api-docs",
    ],
    stack: ["Angular 18", "TypeScript", "RxJS", "Express", "MongoDB"],
    githubUrl: "https://github.com/sairajshinde/SprintSync",
    liveUrl: "https://sprintsync-kappa.vercel.app",
    apiHealthUrl: "https://sprintsync-kappa.vercel.app/api/health",
    apiDocsUrl: "https://sprintsync-kappa.vercel.app/api-docs",
    accent: "from-[#444f24] to-[#90844a]",
    demoAccounts: [
      { role: "Admin", email: "admin@sprintsync.io", password: "Password123!" },
      { role: "Member", email: "member@sprintsync.io", password: "Password123!" },
    ],
  },
  {
    id: "wealthpulse",
    name: "WealthPulse",
    tagline: "Investment Growth & Scenario Projection Tool",
    category: "Angular",
    description:
      "Interactive compound-interest calculator upgraded into a full-stack Angular 18 standalone + Express/MongoDB application for calculating and saving long-term investment projections.",
    architectureNote:
      "Angular 18 standalone components backed by a TypeScript Express/Mongoose API persisting user-owned growth scenarios with server-computed compounding schedules.",
    highlights: [
      "Instant year-by-year compounding schedule via POST /api/projections/calculate",
      "Authenticated saved scenarios for comparing risk/return assumptions",
      "Clean Angular 18 standalone component architecture",
      "Seeded conservative, balanced, and aggressive retirement profiles",
    ],
    stack: ["Angular 18", "TypeScript", "RxJS", "Express", "MongoDB"],
    githubUrl: "https://github.com/sairajshinde/WealthPulse",
    liveUrl: "https://wealthpulse-flax.vercel.app",
    apiHealthUrl: "https://wealthpulse-flax.vercel.app/api/health",
    apiDocsUrl: "https://wealthpulse-flax.vercel.app/api-docs",
    accent: "from-[#ad8820] to-[#b6bbd9]",
    demoAccounts: [
      { role: "Investor", email: "investor@wealthpulse.io", password: "Password123!" },
    ],
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: "Strict TypeScript & Layered APIs",
    description:
      "Every backend separates routing, controllers, services, repositories, and Zod validators with strict compiler checks and centralized error handling.",
  },
  {
    title: "Secure Session Architecture",
    description:
      "Short-lived JWT access tokens paired with HTTP-only rotating refresh cookies stored as SHA-256 hashes, cross-site CORS support, Helmet, and rate limits.",
  },
  {
    title: "Data Integrity & SQL Tuning",
    description:
      "Row-level locks, conditional atomic decrements, idempotency keys, execution-plan indexing, and SSL/TLS cloud connections (Atlas, TiDB Cloud, Upstash).",
  },
  {
    title: "Observability & CI/CD",
    description:
      "Structured JSON logging with Pino, OpenAPI/Swagger docs at /api-docs, active /api/health probes, GA4 instrumentation, Docker Compose, and GitHub Actions.",
  },
];

export const TECH_GROUPS = [
  {
    label: "Frontend & Mobile",
    items: ["Angular", "React 19", "React Native", "Expo", "TypeScript", "JavaScript (ES6+)", "RxJS", "PrimeNG", "Tailwind CSS", "SCSS"],
  },
  {
    label: "Backend & AI",
    items: ["Node.js", "Express.js", "REST APIs", "Gemini AI API", "Webhooks", "BullMQ", "Socket.io", "JWT & RBAC", "Zod", "Swagger / OpenAPI"],
  },
  {
    label: "Databases & Caching",
    items: ["MySQL", "MongoDB", "Mongoose", "Sequelize", "Redis", "Schema Design", "Indexing", "Execution Plans", "Transactions"],
  },
  {
    label: "Cloud, DevOps & Tools",
    items: ["Docker", "GitHub Actions", "Azure DevOps", "AWS", "Azure", "Vercel", "Render", "GA4", "Git", "Postman"],
  },
];
