// All site copy lives here so it can be updated without touching layout code.
// Only add facts that are true and verifiable — no placeholder content.

export const site = {
  name: "Ayalnesh Worku Belete",
  shortName: "Ayal",
  url: "https://portfolio-ayal.vercel.app",
  role: "Software engineer & product builder",
  location: "Bahir Dar, Ethiopia",
  timeZone: "Africa/Addis_Ababa",
  availability: "Open to interesting work",
  // Google Search Console ownership (HTML tag method). Public by design.
  googleSiteVerification: "y-q6S4BwFG8SvYzjHgMuPrt5uolKoTWFvB5oVnYvysk",
  email: "ayalworku.17@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/ayallinked/",
    github: "https://github.com/Ayalwm",
  },
  description:
    "Ayalnesh Worku Belete (Ayal) is a software engineer, product builder and co-founder of Finot Technologies in Bahir Dar, Ethiopia. Selected work, experience and contact.",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experiments", href: "#experiments" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  summary: string;
  body: string[];
  role: string;
  stack: string[];
  status: string;
  year: string;
  visual: "tailors" | "verify" | "finot" | "storewise" | "image";
  image?: { src: string; alt: string; width: number; height: number };
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "tailors",
    index: "01",
    name: "Tailors",
    kicker: "Mobile product · Finot Technologies",
    summary:
      "A shop app for tailoring businesses: orders, sewing progress, payments, ready-made sales and shop finances, in Amharic and English.",
    body: [
      "Tailors is a real product built for real tailoring workflows. We built it alongside a working tailoring shop and shaped it with feedback from the tailors who use it.",
      "It works offline and syncs when the connection comes back. Queued requests replay safely, so an order or a payment is never saved twice or lost.",
    ],
    role: "Co-founder · Mobile & backend engineering",
    stack: ["Flutter", "NestJS", "PostgreSQL"],
    status: "Live on Google Play",
    year: "2026",
    visual: "tailors",
    links: [{ label: "Privacy & support", href: "https://tailors.finot.tech/privacy.html" }],
  },
  {
    id: "finot-verify",
    index: "02",
    name: "Finot Verify",
    kicker: "Product in development · Finot Technologies",
    summary:
      "A shop app that checks an Ethiopian payment against the bank's or wallet's own receipt before the goods are handed over.",
    body: [
      "It is being built now under Finot Technologies. I'll share more here once it ships.",
    ],
    role: "Co-founder · Product & engineering",
    stack: ["In progress"],
    status: "In development",
    year: "2026",
    visual: "verify",
  },
  {
    id: "finot",
    index: "03",
    name: "Finot Technologies",
    kicker: "Company · Co-founded 2026",
    summary:
      "A software company I started with two fellow engineers. We make websites, mobile apps and business software around real needs.",
    body: [
      "The three of us first worked together on a university project: an order system for our staff cafeteria, which replaced paper orders and is still in use today. That project showed us that working software and software that fits a place are not the same thing.",
      "Finot is where we keep doing that work, for clients and for our own products. It is also where my work grew past writing code, into building whole products.",
    ],
    role: "Co-founder & software developer",
    stack: ["Flutter", "NestJS", "PostgreSQL", "Docker"],
    status: "Since August 2026",
    year: "2026—",
    visual: "finot",
    links: [{ label: "finot.tech", href: "https://finot.tech" }],
  },
  {
    id: "storewise",
    index: "04",
    name: "Storewise",
    kicker: "Simtrak Solutions · Remote internship",
    summary:
      "A B2B growth and fulfilment platform for brands, built by Simtrak Solutions in India. I worked on it remotely with their team for just over a year.",
    body: [
      "I built error reporting across the shared React/Next.js and FastAPI codebases: frontend and backend errors, with stack traces and debug details, post straight to the team's Mattermost channel through an incoming webhook. Issues could be traced without anyone reporting them by hand.",
      "I also redesigned key UI components and built an API that raises a user's file upload limit, with validation on both the frontend and backend.",
    ],
    role: "Software development intern",
    stack: ["React", "Next.js", "FastAPI", "Mattermost webhooks"],
    status: "Oct 2024 — Nov 2025",
    year: "2024—2025",
    visual: "storewise",
    links: [{ label: "storewise.in", href: "https://storewise.in/" }],
  },
  {
    id: "cafeteria",
    index: "05",
    name: "Cafeteria Order System",
    kicker: "University project · Team of three",
    summary:
      "An order system for the Bahir Dar University staff cafeteria that replaced paper orders and hand-added daily totals.",
    body: [
      "The cashier enters each order and prints a slip; waiters work from the paper, not from another app. Managers handle the menu, prices and reports.",
      "It ran at the staff cafeteria for two years. The library cafeteria then bought it, and it is still in use.",
    ],
    role: "Full-stack developer",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    status: "In use",
    year: "2024—2025",
    visual: "image",
    image: { src: "/work/oms.webp", alt: "Screens from the cafeteria order system: order entry, menu and reports", width: 848, height: 627 },
  },
];

export type Experiment = {
  name: string;
  note: string;
  stack: string;
  year: string;
  href: string;
  image?: string;
};

export const experiments: Experiment[] = [
  {
    name: "Payment Verification API",
    note: "Checks CBE, BOA and Telebirr payments from an ID or a receipt screenshot",
    stack: "FastAPI · OCR · Playwright",
    year: "2025",
    href: "https://github.com/Ayalwm/payment_verification",
  },
  {
    name: "Guesthouse API",
    note: "Rooms, guests and bookings with JWT auth and roles",
    stack: "NestJS · PostgreSQL",
    year: "2025",
    href: "https://github.com/Ayalwm/guesthouse_backend",
  },
  {
    name: "Support desk with live chat",
    note: "Tickets, real-time chat with staff, email reminders",
    stack: "Django · Channels · Celery",
    year: "2025",
    href: "https://github.com/Ayalwm/customer_support",
    image: "/work/ticket.webp",
  },
  {
    name: "Task board",
    note: "Built in two days for an internship assessment",
    stack: "React",
    year: "2024",
    href: "https://task-manager-lac-kappa.vercel.app/boards",
    image: "/work/task.webp",
  },
  {
    name: "Rick and Morty explorer",
    note: "My first Vue app, on a public GraphQL API",
    stack: "Vue · GraphQL",
    year: "2024",
    href: "https://ricky-and-morty-ashy.vercel.app/",
    image: "/work/ricky.webp",
  },
  {
    name: "AI poem generator",
    note: "A topic in, a short poem out",
    stack: "JavaScript · AI API",
    year: "2024",
    href: "https://poem-generator-two.vercel.app/",
    image: "/work/poem.webp",
  },
  {
    name: "Weather",
    note: "Live weather for any city",
    stack: "JavaScript · REST",
    year: "2024",
    href: "https://week7-ochre-tau.vercel.app/",
    image: "/work/weather.webp",
  },
  {
    name: "Problem solving log",
    note: "100+ LeetCode, HackerRank and Codeforces solutions",
    stack: "Python",
    year: "2026",
    href: "https://github.com/Ayalwm/code-solution",
  },
];

export type Role = {
  company: string;
  title: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Finot Technologies",
    title: "Co-founder & Software Developer",
    place: "Bahir Dar",
    period: "Aug 2026 — Now",
    points: [
      "Build and run Tailors: the Flutter app, the NestJS API and the PostgreSQL data model, deployed with Docker.",
      "Offline-first sync with idempotent replay and retry handling, so orders and payments are never duplicated.",
      "Security pass: PINs in Android Keystore-backed storage, bcrypt on the server, lockout and throttling.",
    ],
  },
  {
    company: "Bekur Technologies",
    title: "Junior Full-Stack Developer",
    place: "Bahir Dar",
    period: "Jul — Oct 2025",
    points: [
      "Built payment verification for CBE, BOA and Telebirr transactions.",
      "Turned Figma designs into mobile screens in React Native and Flutter.",
    ],
  },
  {
    company: "Simtrak Solutions — Storewise",
    title: "Software Development Intern",
    place: "Remote, India · part-time",
    period: "Oct 2024 — Nov 2025",
    points: [
      "Wired error reporting from the shared React/Next.js and FastAPI codebases into the team's Mattermost channel.",
      "Shipped frontend and backend features, API integrations and fixes on the Storewise web app.",
    ],
  },
];

export const education = {
  school: "Bahir Dar University",
  degree: "B.Sc. Software Engineering",
  period: "2021 — 2026",
  detail: "CGPA 3.92 / 4.00",
};

export const training = [
  { name: "AI & Data Science Summer School", by: "University of Hamburg, BDU & AASTU", year: "2024" },
  { name: "Full-Stack & Mobile Development", by: "Minab IT / HaHuJobs & BDIT", year: "2024" },
  { name: "SheCodes Plus", by: "Web, JavaScript & APIs", year: "2024" },
  { name: "Mastercard Foundation Scholar", by: "FAWE · Tana Haik Secondary", year: "High school" },
];

export const tools = ["TypeScript", "Dart", "Python", "React", "Next.js", "Flutter", "NestJS", "FastAPI", "PostgreSQL", "Docker"];

// Things I'm curious about. Edit freely — each item is a topic and a line.
export const curiosities = [
  { topic: "Software architecture", line: "How systems are shaped so they still make sense a year later." },
  { topic: "Product development", line: "Deciding what to build, and what to leave out." },
  { topic: "Entrepreneurship", line: "Turning a useful tool into something people choose to pay for." },
  { topic: "Technology", line: "Where new tools actually change the work, and where they don't." },
  { topic: "New ideas", line: "Small experiments that start as a question." },
];
