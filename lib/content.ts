/**
 * Single source of truth for all site content.
 * Design lives in components; data lives here. Edit copy in this file only.
 */

export const site = {
  url: "https://mothilal.dev",
  title: "Mothilal | Software Engineer & Python Developer | Backend Expert",
  description:
    "Mothilal M is a Python Backend Engineer building FastAPI microservices and production GenAI/LLM features (RAG, LangGraph, Claude) on GCP, Docker and Kubernetes.",
  gaId: "G-Y3T1PYW4SY",
  formEndpoint: "https://formsubmit.co/ajax/mothilal044@gmail.com",
  // Legacy reCAPTCHA Enterprise site key (unused — old site posted to a
  // /verify-recaptcha endpoint that never existed): 6LfA1zYsAAAAAPr4g_m9ZyooOTETf5pXKWz1gW5R
} as const;

export const person = {
  name: "Mothilal M",
  firstName: "Mothilal",
  role: "Software Engineer",
  headline: "Python Backend Engineer | GenAI & LLM Applications",
  company: "10xscale.ai",
  companyUrl: "https://10xscale.ai/",
  companyLocation: "Hyderabad",
  base: "Hyderabad, India",
  email: "mothilal044@gmail.com",
  phone: "+91 9787962328",
  phoneHref: "+919787962328",
  availability: "Open to backend, GenAI and platform engineering roles",
  heroBio:
    "I build FastAPI microservices and ship LLM features to production at 10xscale.ai — RAG pipelines, LangGraph workflows and Claude integrations, plus the PostgreSQL, Redis and RabbitMQ data layer behind them.",
  summary:
    "Python Backend and GenAI Engineer with nearly 2 years of experience building FastAPI microservices and shipping LLM features to production. Built RAG pipelines, LangGraph workflows and Claude integrations, plus the data layer behind them (PostgreSQL, Redis, RabbitMQ, ETL pipelines). Built an OAuth 2.0 + PKCE identity platform used across 5+ products, and deploys on GCP with Docker, Kubernetes and CI/CD that cut deployment time by around 30%.",
  links: {
    linkedin: "https://www.linkedin.com/in/mothilal-m-04803a227",
    github: "https://github.com/Mothilal-M",
    site: "https://mothilal.dev",
  },
  portrait: "/images/mothilal.jpg",
} as const;

/** Ticker strips */
export const marquee = {
  hero: ["PYTHON", "FASTAPI", "LLM / RAG", "LANGGRAPH", "GCP", "KUBERNETES", "POSTGRESQL", "REDIS", "RABBITMQ", "MICROSERVICES"],
  band: ["RELIABLE APIS", "CLEAN DEPLOYS", "SYSTEMS THAT SCALE", "OPEN TO WORK"],
} as const;

export const about = {
  statement:
    "APIs that don't flake. Deploys that don't drift. Systems that scale without drama.",
  paragraphs: [
    "Currently working as a Software Engineer at 10xscale.ai in Hyderabad, building scalable FastAPI microservices and shipping LLM/GenAI features to production — RAG pipelines, LangGraph workflows and Claude integrations. I also built the OAuth 2.0 + PKCE identity platform now used across 5+ products.",
    "I own the data layer behind those features too: PostgreSQL schemas, Redis caching and queues, RabbitMQ messaging and ETL pipelines for structured and unstructured data. I deploy on GCP with Docker, Kubernetes and CI/CD — improvements there cut deployment time by around 30%.",
    "Outside work, I enjoy chess, reading about technology, and exploring new product ideas. Continuous learning helps me bring clearer decisions, better trade-offs, and stronger collaboration into engineering work.",
  ],
  stats: ["Python · FastAPI · GenAI", "10xscale.ai — since Aug 2024", "OSS on PyPI: textextract, injectq", "Hyderabad / Remote"],
} as const;

export interface SkillCategory {
  key: string;
  label: string;
  blurb: string;
  skills: string[];
}

/** Order is the on-page narrative: backend-first positioning. */
export const skillCategories: SkillCategory[] = [
  {
    key: "backend",
    label: "Backend",
    blurb: "APIs and services that hold up in production.",
    skills: ["Python", "FastAPI", "REST APIs", "Microservices", "Async Programming", "API Design", "SQL", "PHP"],
  },
  {
    key: "cloud",
    label: "Cloud & DevOps",
    blurb: "Shipping and running systems on GCP.",
    skills: ["Google Cloud Platform", "Cloud Run", "Cloud SQL", "Docker", "Kubernetes", "CI/CD", "Git / GitHub"],
  },
  {
    key: "data",
    label: "Data & Messaging",
    blurb: "Moving, storing and serving data fast.",
    skills: ["PostgreSQL", "MySQL", "Redis", "RabbitMQ", "ETL Pipelines", "Database Design"],
  },
  {
    key: "ai",
    label: "AI / GenAI",
    blurb: "LLM features shipped to production.",
    skills: ["LLM Integration", "RAG", "LangGraph", "Claude", "Prompt Engineering", "Vertex AI", "AI-assisted Coding"],
  },
  {
    key: "frontend",
    label: "Frontend",
    blurb: "Interfaces that respect the user.",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "jQuery", "Responsive Design", "UI/UX"],
  },
  {
    key: "professional",
    label: "Concepts & Practice",
    blurb: "How I design systems and work with teams.",
    skills: ["System Design", "Distributed Systems", "Scalable Architecture", "Agile / Scrum", "Problem Solving", "Team Collaboration"],
  },
];

export interface TimelineEntry {
  kind: "work" | "education";
  title: string;
  org: string;
  orgUrl?: string;
  location: string;
  start: string;
  end: string;
  year: string;
  description: string;
  /** Resume-style bullet points (shown on /resume and the Experience section). */
  highlights?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    kind: "work",
    title: "Software Engineer",
    org: "10XScale.ai",
    orgUrl: "https://10xscale.ai/",
    location: "Hyderabad",
    start: "Aug 2024",
    end: "Present",
    year: "2024",
    description:
      "Building scalable backend microservices with Python and FastAPI, and shipping LLM/GenAI features — RAG pipelines and LangGraph workflows with Claude — into production systems on Google Cloud Platform.",
    highlights: [
      "Designed and built scalable backend microservices in Python and FastAPI, serving high-performance REST APIs with asynchronous processing.",
      "Integrated LLM/GenAI features into production systems, including RAG pipelines and prompt-engineered workflows using LangGraph and Claude.",
      "Designed PostgreSQL schemas and used Redis for caching/queues and RabbitMQ for asynchronous messaging.",
      "Developed ETL pipelines for processing structured and unstructured data at scale.",
      "Deployed and operated applications on GCP (Cloud Run, Cloud SQL) using Docker; containerized services for Kubernetes.",
      "Improved CI/CD pipelines, reducing deployment time by around 30%.",
      "Collaborated with frontend and ML teams to deliver production-ready features end to end.",
    ],
  },
  {
    kind: "education",
    title: "B.Sc. Computer Science",
    org: "Government Arts College, Coimbatore",
    orgUrl: "https://gacbe.ac.in/",
    location: "Coimbatore",
    start: "2021",
    end: "2024",
    year: "2021",
    description:
      "Foundation in algorithms, data structures, and system design now supports day-to-day work on API design, debugging production issues, and performance-oriented delivery.",
  },
];

export interface Project {
  slug: string;
  title: string;
  problem: string;
  role: string;
  outcome: string;
  tags: string[];
  /** Resume-style bullet points (shown on /resume). */
  highlights?: string[];
  links: { live?: string; repo?: string; video?: string };
  /** Bento sizing: lg = featured 2-col, tall = 1-col tall, wide = 2-col, sm = 1-col */
  size: "lg" | "tall" | "wide" | "sm";
}

export const projects: Project[] = [
  {
    slug: "identity-platform",
    title: "Centralized Identity Platform",
    problem: "Authentication was fragmented across 5+ products, each with its own login and token handling.",
    role: "Built an OAuth 2.0 authorization server with PKCE, JWT access tokens and refresh-token rotation.",
    outcome: "One secure, scalable sign-in and authorization flow shared across 5+ products.",
    tags: ["Python", "FastAPI", "OAuth 2.0 / PKCE", "JWT"],
    highlights: [
      "Built a centralized authentication system (OAuth 2.0 + PKCE) with JWT and refresh-token rotation, replacing fragmented auth across 5+ products.",
      "Designed secure, scalable authorization flows for distributed systems.",
    ],
    links: {},
    size: "lg",
  },
  {
    slug: "10xmindplay",
    title: "10xMindPlay",
    problem: "Users needed engaging, measurable cognitive practice online.",
    role: "Built backend APIs supporting dynamic workflows and AI-driven personalization features.",
    outcome: "Launched a live AI cognitive platform with structured, personalized challenges.",
    tags: ["Python", "FastAPI", "LLM", "TypeScript"],
    highlights: ["Built backend APIs supporting dynamic workflows and AI-driven personalization features."],
    links: { live: "https://10xmindplay.mothilal.dev/" },
    size: "tall",
  },
  {
    slug: "typesense-search",
    title: "Typesense Search Platform",
    problem: "Users needed instant search, filtering and ranking over large datasets.",
    role: "Built the real-time search interface and backend APIs for search, filtering and ranking.",
    outcome: "Low-latency AI search with optimized queries over large datasets.",
    tags: ["Typesense", "FastAPI", "AI Search"],
    highlights: [
      "Built a high-performance, real-time search interface with backend APIs for search, filtering, and ranking.",
      "Optimized queries for low-latency responses over large datasets.",
    ],
    links: {},
    size: "sm",
  },
  {
    slug: "virtual-try-on",
    title: "Virtual Try-On",
    problem: "Shoppers couldn't preview products on themselves before buying.",
    role: "Built real-time face detection and overlay rendering with Python and OpenCV.",
    outcome: "A smooth, real-time AR try-on experience.",
    tags: ["Python", "OpenCV", "AR", "Computer Vision"],
    highlights: [
      "Built a real-time virtual try-on system with face detection and overlay rendering, optimized for smooth interaction.",
    ],
    links: {},
    size: "sm",
  },
  {
    slug: "open-source",
    title: "Open-Source Python Packages",
    problem: "Common backend needs — text extraction and dependency injection — kept being rebuilt per project.",
    role: "Authored and published reusable Python packages on PyPI.",
    outcome: "textextract and injectq, available to anyone via pip install.",
    tags: ["Python", "PyPI", "Open Source"],
    highlights: ["Published Python packages on PyPI: textextract, injectq."],
    links: { repo: "https://github.com/Mothilal-M" },
    size: "sm",
  },
  {
    slug: "seat-matrix",
    title: "College Admission Seat Matrix",
    problem: "Manual seat allocation caused delays and inconsistencies.",
    role: "Built the end-to-end admission workflow and reporting modules.",
    outcome: "Improved seat publishing speed and reduced manual coordination overhead.",
    tags: ["PHP", "MySQL", "JavaScript", "Admin Workflows"],
    links: { repo: "https://github.com/Mothilal-M" },
    size: "sm",
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    problem: "Needed a single place to communicate skills and work quality.",
    role: "Designed and built the full UX, content, and implementation — you're looking at it.",
    outcome: "An animated 3D portfolio built with Next.js, React Three Fiber, and GSAP.",
    tags: ["Next.js", "React Three Fiber", "GSAP", "Tailwind"],
    links: { live: "https://mothilal.dev", repo: "https://github.com/Mothilal-M/Portfolio" },
    size: "sm",
  },
];

/** Extra resume lines shown on /resume. */
export const resumeExtras = [
  { label: "Open Source", value: "Published Python packages on PyPI — textextract, injectq" },
  { label: "Other", value: "Agile/Scrum experience; active open-source / GitHub contributor" },
] as const;

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "Who is Mothilal M?",
    answer:
      "Mothilal M is a Python Backend and GenAI Engineer based in Hyderabad, India, working as a Software Engineer at 10xscale.ai. He builds scalable FastAPI microservices and ships LLM features to production — RAG pipelines, LangGraph workflows and Claude integrations — on Google Cloud Platform (GCP).",
  },
  {
    question: "What technical stack and technologies does Mothilal specialize in?",
    answer:
      "Mothilal's core stack is Python, FastAPI, REST APIs and async microservices; GenAI with LLM integration, RAG, LangGraph, prompt engineering and Vertex AI; PostgreSQL, MySQL, Redis and RabbitMQ; and Google Cloud Platform (Cloud Run, Cloud SQL), Docker, Kubernetes and CI/CD.",
  },
  {
    question: "Where is Mothilal based and is he available for remote roles?",
    answer:
      "Mothilal is based in Hyderabad (Telangana), India, and is originally from Dharmapuri (Tamil Nadu). He is open to full-time backend, GenAI and platform engineering roles, freelance consulting, and remote engineering opportunities globally.",
  },
  {
    question: "What major software projects has Mothilal built?",
    answer:
      "Featured projects include a Centralized Identity Platform (an OAuth 2.0 + PKCE authorization server used across 5+ products), 10xMindPlay (an AI cognitive platform), a Typesense-powered real-time search platform, a Python/OpenCV virtual try-on system, the open-source PyPI packages textextract and injectq, and his animated 3D portfolio at mothilal.dev.",
  },
  {
    question: "Is Mothilal an employee at 10xscale.ai?",
    answer:
      "Yes, Mothilal M has been a Software Engineer at 10xscale.ai in Hyderabad since August 2024. He builds production backend microservices and GenAI features using Python, FastAPI, LangGraph, Docker, Kubernetes and Google Cloud Platform (GCP).",
  },
  {
    question: "Why consider Mothilal for backend software engineering roles?",
    answer:
      "Mothilal has shipped LLM features (RAG, LangGraph, Claude) to production, built an OAuth 2.0 + PKCE identity platform used across 5+ products, and improved CI/CD pipelines to cut deployment time by around 30% — backed by solid PostgreSQL, Redis and RabbitMQ data-layer work.",
  },
  {
    question: "How can I get in touch with or hire Mothilal?",
    answer:
      "You can contact Mothilal directly via email at mothilal044@gmail.com, connect on LinkedIn at linkedin.com/in/mothilal-m-04803a227, explore open-source code on GitHub at github.com/Mothilal-M, or submit a message through the contact form on mothilal.dev.",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const footer = {
  blurb:
    "Python backend and GenAI engineering — FastAPI microservices, LLM/RAG features, Google Cloud Platform, Docker and Kubernetes. Available for freelance projects and full-time opportunities.",
  location: "Dharmapuri, TN — Hyderabad",
} as const;
