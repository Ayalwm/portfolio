// All site copy lives here so it can be updated without touching layout code.
// Only add facts that are true and verifiable — no placeholder content.

export const site = {
  name: "Ayalnesh Worku Belete",
  shortName: "Ayal",
  url: "https://portfolio-ayal.vercel.app",
  title: "Ayalnesh Worku Belete | Software Engineer & Product Builder",
  description:
    "Ayalnesh Worku Belete is a software engineer and product builder from Ethiopia, developing practical software products and digital solutions.",
  jobTitle: "Software Engineer",
  city: "Bahir Dar",
  country: "Ethiopia",
  countryCode: "ET",
  timeZone: "Africa/Addis_Ababa",
  availability: "Open to interesting work",
  // Google Search Console ownership (HTML tag method). Public by design.
  googleSiteVerification: "y-q6S4BwFG8SvYzjHgMuPrt5uolKoTWFvB5oVnYvysk",
  email: "ayalworku.17@gmail.com",
  cv: "/Ayalnesh-Worku-Belete-CV.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/ayallinked/",
    github: "https://github.com/Ayalwm",
  },
};

/* ------------------------------------------------------------------ */
/* Tailors: the lead case study                                        */
/* ------------------------------------------------------------------ */

export const tailors = {
  name: "Tailors",
  kicker: "Mobile product · Finot Technologies",
  headline: "A tailor shop, run from the phone it already has.",
  summary:
    "A bilingual shop app for tailoring businesses: customers, measurements, orders, sewing progress, payments, ready-made sales and shop expenses, in Amharic and English, online or off.",
  meta: [
    { label: "Role", value: "Co-founder · Flutter app, NestJS API, data model" },
    { label: "Stack", value: "Flutter, NestJS, PostgreSQL, Docker" },
    { label: "Status", value: "Released on Google Play, Android" },
    { label: "Year", value: "2026" },
  ],
  links: [{ label: "Privacy & support", href: "https://tailors.finot.tech/privacy.html" }],
  screens: [
    { src: "/work/tailors-home.webp", caption: "Shop home: what's pending, ready, owed and paid" },
    { src: "/work/tailors-measurements.webp", caption: "Measurements per garment, in cm or inches" },
    { src: "/work/tailors-orders.webp", caption: "Orders by stage, including group orders" },
    { src: "/work/tailors-order-detail.webp", caption: "One order: balance, tailor, measurements" },
    { src: "/work/tailors-staff.webp", caption: "Owner, sales and tailors, each with a PIN" },
    { src: "/work/tailors-order-amharic.webp", caption: "The same order, in Amharic" },
  ],
  story: [
    {
      label: "The problem",
      text: "In a tailor shop, an order lives in many places at once: the customer's measurements, the agreed price, the deposit, who is sewing it, and when it is due. When those live on paper, things get lost between the counter and the sewing table.",
    },
    {
      label: "Why it matters",
      text: "Every lost measurement is a customer measured twice, and every forgotten balance is money the shop never collects. These are small shops, so each one counts.",
    },
    {
      label: "Our approach",
      text: "We built it alongside a working tailoring shop and set one test for the first version: a shop can take an order from the counter to pickup without our help. Anything that did not serve that loop waited.",
    },
  ],
  workflow: [
    { step: "Customer", text: "Find or add the customer by phone; past measurements are already there." },
    { step: "Measure", text: "Fields per garment (kemis, shirt, suri or the shop's own), renamed in the shop's own words." },
    { step: "Order", text: "Price, deposit and pickup date. A ticket number is generated; group orders cover weddings and families." },
    { step: "Sew", text: "Assign a tailor, who sees a personal work queue: waiting, being sewn, ready." },
    { step: "Pick up", text: "The balance is paid in cash, telebirr or CBE, and the order is handed over and closed." },
  ],
  decisions: [
    {
      title: "Offline first",
      text: "Orders and payments are saved on the phone and sent when the connection returns. Local records get temporary IDs that are mapped to server IDs on sync, and a failed connection doesn't count as a failed attempt.",
    },
    {
      title: "Money is never written twice",
      text: "Payments, expenses and stock changes are idempotent, so a request replayed after a dropped connection can't record a payment twice. Unsent changes wait with the account that made them, even after sign-out.",
    },
    {
      title: "Roles and PINs",
      text: "The owner, sales staff and tailors each sign in with their own PIN and only see what they need. PINs live in Android Keystore-backed storage and are bcrypt-hashed on the server, with lockout and request throttling.",
    },
    {
      title: "One shop, one boundary",
      text: "Every shop is its own organization in PostgreSQL, and every API call is scoped to it, with isolation checks in the test scripts.",
    },
  ],
  fromTheShop: {
    intro: "What changed during the pilot, in October 2026:",
    items: [
      "Added a dedicated tailor role, with its own work queue, and shop settings.",
      "A tailor can now be assigned when the order is placed, and the newest orders come first.",
      "Removed the separate manager role, leaving owner, sales and tailor.",
      "Simplified the screens before the Play Store release.",
    ],
  },
  status: "Released on Google Play in October 2026, built in Flutter with a NestJS and PostgreSQL backend. Screens shown use the app's sample data.",
};

/* ------------------------------------------------------------------ */
/* Other selected work                                                 */
/* ------------------------------------------------------------------ */

export type StoryProject = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  summary: string;
  visual: "verify" | "storewise" | "cafeteria";
  meta: { label: string; value: string }[];
  status: { label: string; tone: "live" | "progress" | "past" };
  story: { label: string; text: string }[];
  links?: { label: string; href: string }[];
};

export const projects: StoryProject[] = [
  {
    id: "finot-verify",
    index: "02",
    name: "Finot Verify",
    kicker: "Product in development · Finot Technologies",
    summary:
      "A shop app that checks an Ethiopian bank or wallet payment against the bank's own receipt before goods are handed over.",
    visual: "verify",
    meta: [
      { label: "Role", value: "Co-founder · product & engineering" },
      { label: "Being built with", value: "Flutter, FastAPI" },
    ],
    status: { label: "In development, not launched", tone: "progress" },
    story: [
      {
        label: "The problem",
        text: "Shops hand goods over once a payment looks done. Finot Verify is about checking that it actually happened first.",
      },
      {
        label: "Approach",
        text: "It reads the public receipt the customer has already shared, directly from the bank's or wallet's own receipt page. It is not a bank product, and receipts are not passed to any other verifier.",
      },
      {
        label: "Where it comes from",
        text: "It builds on the payment verification work I did in 2025 for CBE, BOA and Telebirr receipts.",
      },
    ],
  },
  {
    id: "storewise",
    index: "03",
    name: "Storewise",
    kicker: "Simtrak Solutions · remote internship",
    summary:
      "Storewise is a B2B growth and fulfilment platform built by Simtrak Solutions in India. I worked on it remotely, part-time, with their team for just over a year.",
    visual: "storewise",
    meta: [
      { label: "Role", value: "Software development intern" },
      { label: "Stack", value: "React, Next.js, FastAPI" },
      { label: "When", value: "Oct 2024 — Nov 2025" },
    ],
    status: { label: "Internship completed", tone: "past" },
    links: [{ label: "storewise.in", href: "https://storewise.in/" }],
    story: [
      {
        label: "The problem",
        text: "When something broke, tracing it meant back-and-forth between people: someone noticed, someone reported it, someone went looking for the error.",
      },
      {
        label: "What I built",
        text: "Error reporting across the shared React/Next.js and FastAPI codebases. Frontend and backend errors now post, with stack traces and debug details, to the team's Mattermost channel through an incoming webhook.",
      },
      {
        label: "Also",
        text: "I redesigned some key UI components and built an API that raises a user's file upload limit, with validation on both ends. The rest was everyday team work: features, API integration, testing and debugging.",
      },
    ],
  },
  {
    id: "cafeteria",
    index: "04",
    name: "Cafeteria Order System",
    kicker: "University project · team of three",
    summary:
      "An order system for the Bahir Dar University staff cafeteria that replaced paper orders and hand-added daily totals.",
    visual: "cafeteria",
    meta: [
      { label: "Role", value: "Full-stack developer" },
      { label: "Stack", value: "MongoDB, Express, React, Node.js" },
      { label: "When", value: "2024 — 2025" },
    ],
    status: { label: "Still in use", tone: "live" },
    story: [
      {
        label: "The problem",
        text: "Orders were written on paper and totals were added up by hand at the end of the day, which was slow and easy to get wrong.",
      },
      {
        label: "Approach",
        text: "We fitted it to how the cafeteria already worked. The cashier enters the order and prints a slip, and the waiters work from the paper, not from another app. Managers handle the menu, prices and reports.",
      },
      {
        label: "Built",
        text: "A MERN app on one computer, with the server on the same machine and separate cashier and manager accounts. No dedicated server was needed.",
      },
      {
        label: "Outcome",
        text: "It ran at the staff cafeteria for two years. Then the library cafeteria bought it, and it is still in use.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Experiments                                                         */
/* ------------------------------------------------------------------ */

export type Experiment = {
  name: string;
  note: string;
  kind: "Prototype" | "Learning" | "Practice";
  stack: string;
  year: string;
  href: string;
  image?: string;
};

// Add new experiments at the top.
export const experiments: Experiment[] = [
  {
    name: "Problem solving log",
    note: "100+ LeetCode, HackerRank and Codeforces solutions",
    kind: "Practice",
    stack: "Python",
    year: "2026",
    href: "https://github.com/Ayalwm/code-solution",
  },
  {
    name: "Payment verification API",
    note: "Checks CBE, BOA and Telebirr payments from an ID or a receipt screenshot",
    kind: "Prototype",
    stack: "FastAPI · OCR · Playwright",
    year: "2025",
    href: "https://github.com/Ayalwm/payment_verification",
  },
  {
    name: "Guesthouse API",
    note: "Rooms, guests and bookings with JWT auth and roles",
    kind: "Learning",
    stack: "NestJS · PostgreSQL",
    year: "2025",
    href: "https://github.com/Ayalwm/guesthouse_backend",
  },
  {
    name: "Support desk with live chat",
    note: "Tickets, real-time chat with staff, email reminders",
    kind: "Learning",
    stack: "Django · Channels · Celery",
    year: "2025",
    href: "https://github.com/Ayalwm/customer_support",
    image: "/work/ticket.webp",
  },
  {
    name: "Task board",
    note: "Built in two days for an internship assessment",
    kind: "Practice",
    stack: "React",
    year: "2024",
    href: "https://task-manager-lac-kappa.vercel.app/boards",
    image: "/work/task.webp",
  },
  {
    name: "Rick and Morty explorer",
    note: "My first Vue app, on a public GraphQL API",
    kind: "Learning",
    stack: "Vue · GraphQL",
    year: "2024",
    href: "https://ricky-and-morty-ashy.vercel.app/",
    image: "/work/ricky.webp",
  },
  {
    name: "AI poem generator",
    note: "Type a topic, get a short poem back",
    kind: "Learning",
    stack: "JavaScript · AI API",
    year: "2024",
    href: "https://poem-generator-two.vercel.app/",
    image: "/work/poem.webp",
  },
  {
    name: "Weather",
    note: "Live weather for any city",
    kind: "Learning",
    stack: "JavaScript · REST",
    year: "2024",
    href: "https://week7-ochre-tau.vercel.app/",
    image: "/work/weather.webp",
  },
];

/* ------------------------------------------------------------------ */
/* Experience, education, skills, curiosities                          */
/* ------------------------------------------------------------------ */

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
      "Turned Figma designs into mobile screens in React Native and Flutter, plus testing, debugging and feature work.",
    ],
  },
  {
    company: "Simtrak Solutions",
    title: "Software Development Intern · Storewise",
    place: "Remote (India), part-time",
    period: "Oct 2024 — Nov 2025",
    points: [
      "Wired error reporting from the shared React/Next.js and FastAPI codebases into the team's Mattermost channel.",
      "Built frontend and backend features, API integrations and fixes on the Storewise web app.",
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

// Only tools used in real work above. One line per group, no logo wall.
export const skills = [
  { group: "Frontend engineering", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { group: "Backend engineering", items: ["NestJS", "Node.js", "Express", "FastAPI", "Python", "REST APIs"] },
  { group: "Mobile development", items: ["Flutter", "Dart", "React Native"] },
  { group: "Databases & infrastructure", items: ["PostgreSQL", "MongoDB", "MySQL", "Docker", "Linux"] },
  { group: "Tools & workflow", items: ["Git & GitHub", "Figma handoff", "Webhooks & integrations", "Testing & debugging"] },
];

// Things I'm curious about. Edit freely — each item is a topic and a line.
export const curiosities = [
  { topic: "Software architecture", line: "How systems are shaped so they still make sense a year later." },
  { topic: "Product development", line: "Deciding what to build, and what to leave out." },
  { topic: "Entrepreneurship", line: "Turning a useful tool into something people choose to pay for." },
  { topic: "Technology", line: "Where new tools actually change the work, and where they don't." },
  { topic: "New ideas", line: "Small experiments that start as a question." },
];

/* ------------------------------------------------------------------ */
/* Multi-page structure                                                */
/* ------------------------------------------------------------------ */

export const pages = {
  home: {
    path: "/",
    title: site.title,
    description: site.description,
  },
  work: {
    path: "/work",
    title: "Selected Work",
    description:
      "Selected work by Ayalnesh Worku Belete: Tailors, Finot Verify, Storewise and the Cafeteria Order System.",
  },
  tailors: {
    path: "/work/tailors",
    title: "Tailors — Case Study",
    description:
      "Case study: Tailors, a bilingual, offline-first shop app for tailoring businesses in Ethiopia, built with Flutter, NestJS and PostgreSQL by Ayalnesh Worku Belete.",
  },
  verify: {
    path: "/work/finot-verify",
    title: "Finot Verify — In Development",
    description:
      "Finot Verify, a shop app in development at Finot Technologies that checks Ethiopian bank and wallet payments against the bank's own receipt before goods are handed over.",
  },
  experiments: {
    path: "/experiments",
    title: "Experiments",
    description:
      "Experiments by Ayalnesh Worku Belete: prototypes, learning projects and practice in FastAPI, NestJS, Django, React, Vue and Python, with code and live demos.",
  },
  finot: {
    path: "/finot",
    title: "Finot Technologies",
    description:
      "Finot Technologies, the software company Ayalnesh Worku Belete co-founded in Bahir Dar, Ethiopia: websites, mobile applications and business software designed around real needs.",
  },
  about: {
    path: "/about",
    title: "About",
    description:
      "About Ayalnesh Worku Belete: software engineer in Bahir Dar, Ethiopia, B.Sc. Software Engineering from Bahir Dar University, and co-founder of Finot Technologies.",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description: "Contact Ayalnesh Worku Belete by email, LinkedIn or GitHub, or download the CV.",
  },
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Experiments", href: "/experiments" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type DirectoryEntry = {
  id: string;
  name: string;
  category: string;
  description: string;
  tech: string[];
  status: string;
  tone: "live" | "progress" | "past";
  year: string;
  href: string;
  cta: string;
  visual: "tailors" | "verify" | "storewise" | "cafeteria";
};

// The /work directory and the homepage featured list read from here.
export const directory: DirectoryEntry[] = [
  {
    id: "tailors",
    name: "Tailors",
    category: "Mobile product",
    description: "A bilingual, offline-first shop app for tailoring businesses: orders, measurements, payments and staff.",
    tech: ["Flutter", "NestJS", "PostgreSQL"],
    status: "Released on Google Play",
    tone: "live",
    year: "2026",
    href: "/work/tailors",
    cta: "Read the case study",
    visual: "tailors",
  },
  {
    id: "finot-verify",
    name: "Finot Verify",
    category: "Product in development",
    description: "Checks an Ethiopian bank or wallet payment against the bank's own receipt before goods are handed over.",
    tech: ["Flutter", "FastAPI"],
    status: "In development",
    tone: "progress",
    year: "2026",
    href: "/work/finot-verify",
    cta: "See the project",
    visual: "verify",
  },
  {
    id: "storewise",
    name: "Storewise",
    category: "Internship · web platform",
    description: "A year with Simtrak Solutions' remote team, including error reporting into Mattermost.",
    tech: ["React", "Next.js", "FastAPI"],
    status: "Internship completed",
    tone: "past",
    year: "2024—2025",
    href: "/work#storewise",
    cta: "Read what I built",
    visual: "storewise",
  },
  {
    id: "cafeteria",
    name: "Cafeteria Order System",
    category: "University project",
    description: "Replaced paper orders at the BDU staff cafeteria; later bought by the library cafeteria.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    status: "Still in use",
    tone: "live",
    year: "2024—2025",
    href: "/work#cafeteria",
    cta: "Read the story",
    visual: "cafeteria",
  },
];

export const featuredIds = ["tailors", "finot-verify", "cafeteria"];

/* Extra depth for the Tailors case study page */
export const tailorsDeep = {
  architecture: {
    intro:
      "One Flutter app for every role, talking to one API. Each shop is its own organization, and the API scopes every request to it.",
    layers: [
      { name: "Flutter app", note: "Android · owner, sales and tailor views · local queue for offline work" },
      { name: "NestJS API", note: "Runs in Docker · JWT auth · role guards · rate limiting · scoped to one shop" },
      { name: "PostgreSQL", note: "Shops, users, customers, orders, payments, stock and expenses" },
      { name: "Photo storage", note: "Uploads go to disk or S3-compatible storage; never into the database" },
    ],
  },
  auth: [
    "Each person signs in with a phone number and their own PIN. The API issues a JWT, and role guards decide what each role can see and do.",
    "PINs are stored in Android Keystore-backed storage on the phone and bcrypt-hashed on the server, with lockout and request throttling.",
    "New shops verify an email address with a one-time code, and the same code resets a forgotten PIN.",
  ],
  lessons: [
    {
      title: "Shrink the first version to one loop",
      text: "The pilot plan kept a single test: a shop takes an order from the counter to pickup without our help. Replacing mock data with real APIs one workflow at a time kept us shipping instead of rebuilding.",
    },
    {
      title: "Offline is the normal case",
      text: "The biggest round of fixes before release was in offline sync: temporary IDs, retries, and unsent work after sign-out. It landed before the first Play Store update.",
    },
    {
      title: "Fewer roles, simpler screens",
      text: "During the pilot we added a tailor role and removed the separate manager role, then simplified the screens before release. Three clear roles beat four overlapping ones.",
    },
  ],
};

/* Finot Verify page */
export const verify = {
  name: "Finot Verify",
  kicker: "Product in development · Finot Technologies",
  headline: "Check the payment before the goods leave the shop.",
  summary:
    "A shop app that checks an Ethiopian bank or wallet payment against the bank's own receipt page before goods are handed over.",
  status: "In development. Not launched yet: what's described here is what is being built.",
  meta: [
    { label: "Role", value: "Co-founder · product & engineering" },
    { label: "Being built with", value: "Flutter app, FastAPI service" },
    { label: "Platforms", value: "Android and iOS (in development)" },
    { label: "Status", value: "In development" },
  ],
  story: [
    {
      label: "The problem",
      text: "Shops hand goods over once a payment looks done: a screenshot, a message, a reference number. Finot Verify is about checking that the payment actually happened first.",
    },
    {
      label: "The approach",
      text: "The app reads the public receipt the customer has already shared, directly from the bank's or wallet's own receipt page. It is not a bank product, and receipts are not passed to any other verifier.",
    },
    {
      label: "Designed for how people pay",
      text: "Payment methods are ordered by how people actually pay in Ethiopia, starting with Telebirr and CBE.",
    },
    {
      label: "Where it comes from",
      text: "It builds on the payment verification work I did in 2025 for CBE, BOA and Telebirr receipts, first as an API and then inside a shop's workflow.",
    },
  ],
  current: {
    intro: "Recent work on the current build:",
    items: [
      "A clearer verify flow and a plainer sign-in",
      "First-time setup for a new shop",
      "Payment history grouped by day, with search and filters",
      "Larger, more readable text layouts",
    ],
  },
};

/* Finot Technologies: told on the About page as my company, not as a project */
export const finot = {
  name: "Finot Technologies",
  role: "Co-founder & software developer",
  since: "Since August 2026",
  place: "Bahir Dar, Ethiopia",
  url: "https://finot.tech",
  summary:
    "A small software company I started with two fellow engineers. We build websites, mobile apps and business software around real needs, for clients and as our own products.",
  story: [
    {
      label: "How it started",
      text: "The three of us first built software together at university: the cafeteria order system. Finot is where we kept working together.",
    },
    {
      label: "What it changed",
      text: "Running our own product means the work doesn't stop at code: a Play Store listing, a privacy policy, account deletion, support email, and deciding what the first version leaves out.",
    },
    {
      label: "Now",
      text: "Tailors is released, Finot Verify is in development, and we take on client work alongside them.",
    },
  ],
};

export const portrait = {
  src: "/work/ayal-portrait.webp",
  width: 883,
  height: 1041,
  alt: "Portrait of Ayalnesh Worku Belete",
};

/* ------------------------------------------------------------------ */
/* Concise content (v4): show, don't tell                             */
/* ------------------------------------------------------------------ */

export const intro = {
  line: "I build software for real shops, real teams and real people, from Bahir Dar.",
  now: "Building Tailors and Finot Verify at Finot Technologies",
  belief: "Working software and software that fits the room are not the same thing.",
};

export type WorkItem = {
  id: string;
  name: string;
  line: string;
  year: string;
  status: string;
  tone: "live" | "progress" | "past";
  stack: string;
  role: string;
  href?: string;
  preview: { src: string; shape: "phone" | "wide" | "icon" };
  /** Short inline details for projects without their own page. */
  details?: { text: string; link?: { label: string; href: string } };
};

export const workList: WorkItem[] = [
  {
    id: "tailors",
    name: "Tailors",
    line: "A shop app for tailors. Offline, Amharic and English.",
    year: "2026",
    status: "On Google Play",
    tone: "live",
    stack: "Flutter · NestJS · PostgreSQL",
    role: "Co-founder, engineering",
    href: "/work/tailors",
    preview: { src: "/work/tailors-home.webp", shape: "phone" },
  },
  {
    id: "finot-verify",
    name: "Finot Verify",
    line: "Checks a payment against the bank's own receipt.",
    year: "2026",
    status: "In development",
    tone: "progress",
    stack: "Flutter · FastAPI",
    role: "Co-founder, product & engineering",
    href: "/work/finot-verify",
    preview: { src: "/work/finot-mark.webp", shape: "icon" },
  },
  {
    id: "storewise",
    name: "Storewise",
    line: "A year with Simtrak's remote team in India.",
    year: "2024—25",
    status: "Internship",
    tone: "past",
    stack: "React · Next.js · FastAPI",
    role: "Software development intern",
    preview: { src: "/work/storewise.webp", shape: "wide" },
    details: {
      text: "I wired error reporting from the React/Next.js and FastAPI codebases into the team's Mattermost channel, so errors arrived without anyone reporting them. Plus everyday feature and API work.",
      link: { label: "storewise.in", href: "https://storewise.in/" },
    },
  },
  {
    id: "cafeteria",
    name: "Cafeteria Order System",
    line: "Replaced paper orders. Still in use.",
    year: "2024—25",
    status: "In use",
    tone: "live",
    stack: "MongoDB · Express · React · Node.js",
    role: "Full-stack, team of three",
    preview: { src: "/work/oms.webp", shape: "wide" },
    details: {
      text: "Built with two classmates for our university staff cafeteria. The cashier prints a slip and the waiters follow the paper, not an app. It ran for two years, then the library cafeteria bought it.",
    },
  },
];

export const tailorsShort = {
  line: "A shop app for tailoring businesses: customers, measurements, orders, payments and staff. Works offline, in Amharic and English.",
  facts: [
    { k: "Role", v: "Co-founder · app, API, data" },
    { k: "Stack", v: "Flutter · NestJS · PostgreSQL" },
    { k: "Status", v: "On Google Play, Android" },
    { k: "Year", v: "2026" },
  ],
  notes: [
    { title: "Works offline", text: "Orders and payments save on the phone and sync when the internet comes back." },
    { title: "Never twice", text: "A payment replayed after a dropped connection is never recorded twice." },
    { title: "Built in a real shop", text: "Shaped during a pilot with a working tailoring shop: a tailor role added, a manager role removed, screens simplified." },
  ],
};

export const verifyShort = {
  line: "Checks an Ethiopian bank or wallet payment against the bank's own receipt page, before the goods leave the shop.",
  steps: [
    { title: "The customer shares a receipt", note: "A Telebirr code, a CBE link, a reference" },
    { title: "The app opens the bank's own receipt page", note: "No other verifier sees it" },
    { title: "The shop sees if it's real", note: "Before handing anything over" },
  ],
  note: "Still being built. It grows out of the payment verification work I did in 2025.",
};

export const aboutShort = {
  paragraphs: [
    "I'm Ayalnesh Worku Belete, Ayal to most people. I studied Software Engineering at Bahir Dar University and finished in 2026.",
    "My first real project was an order system for our staff cafeteria. It's still running. Since then I've worked remotely with Simtrak's team in India, built payment verification at Bekur, and co-founded Finot Technologies with the same two classmates.",
    "Now I build products end to end, mostly in Flutter, NestJS and PostgreSQL.",
  ],
  timeline: [
    { years: "2026 —", what: "Finot Technologies", role: "Co-founder" },
    { years: "2025", what: "Bekur Technologies", role: "Junior full-stack developer" },
    { years: "2024 — 25", what: "Simtrak Solutions", role: "Remote intern, Storewise" },
    { years: "2021 — 26", what: "Bahir Dar University", role: "B.Sc. Software Engineering · 3.92" },
  ],
};

/* ------------------------------------------------------------------ */
/* v5: The digital universe — destinations, archive, system map       */
/* ------------------------------------------------------------------ */

export const statement = "I turn complex problems into working software.";

export const destinations = [
  { n: "01", name: "Workshop", href: "/work", note: "Products & work", swatch: "#173a2b" },
  { n: "02", name: "Archive", href: "/about#archive", note: "The journey so far", swatch: "#c2410c" },
  { n: "03", name: "Laboratory", href: "/experiments", note: "Experiments", swatch: "#1d1c1a" },
  { n: "04", name: "Finot", href: "/finot", note: "The company", swatch: "#061e3f" },
  { n: "05", name: "About", href: "/about", note: "The person", swatch: "#ebe4d6" },
  { n: "06", name: "Contact", href: "/contact", note: "Say hello", swatch: "#e0a54a" },
];

export type ArchiveStage = { year: string; month?: string; title: string; where: string; text: string; kind: "study" | "work" | "build" | "company" };

// Every entry comes from the CV or the project repositories.
export const archive: ArchiveStage[] = [
  { year: "2021", title: "Software Engineering begins", where: "Bahir Dar University", text: "A five-year B.Sc. programme, taught in English.", kind: "study" },
  { year: "2024", title: "First system in real use", where: "Staff cafeteria, BDU", text: "An order system built with two classmates replaces paper orders. It later moves to the library cafeteria.", kind: "build" },
  { year: "2024", month: "Oct", title: "Remote, with a team in India", where: "Simtrak Solutions · Storewise", text: "Part-time internship on a React/Next.js and FastAPI product. Error reporting into Mattermost.", kind: "work" },
  { year: "2025", month: "Jul", title: "Payments, verified", where: "Bekur Technologies", text: "Payment verification for CBE, BOA and Telebirr, and mobile screens from Figma.", kind: "work" },
  { year: "2026", month: "Jun", title: "Graduated", where: "Bahir Dar University", text: "B.Sc. Software Engineering, CGPA 3.92 / 4.00.", kind: "study" },
  { year: "2026", month: "Aug", title: "Finot Technologies", where: "Bahir Dar", text: "Co-founded with the same two classmates from the cafeteria project.", kind: "company" },
  { year: "2026", month: "Oct", title: "Tailors ships", where: "Google Play", text: "A shop app for tailors, built alongside a working shop and released on Android.", kind: "build" },
  { year: "2026", month: "Nov", title: "Finot Verify, in progress", where: "Finot Technologies", text: "Checking payments against the bank's own receipt. Still being built.", kind: "build" },
];

export type SystemNode = { id: string; label: string; parent?: string; text: string; href?: string; cta?: string };

export const systemMap: SystemNode[] = [
  { id: "ayal", label: "Ayal", text: "Software engineer and product builder in Bahir Dar.", href: "/about", cta: "About" },
  { id: "eng", label: "Software engineering", parent: "ayal", text: "Full-stack web and Flutter: React, Next.js, NestJS, FastAPI, PostgreSQL.", href: "/about#archive", cta: "Archive" },
  { id: "product", label: "Product development", parent: "ayal", text: "From the first conversation with a shop to a release on Google Play.", href: "/work", cta: "Workshop" },
  { id: "tailors", label: "Tailors", parent: "product", text: "Offline-first shop app for tailors. Released on Google Play.", href: "/work/tailors", cta: "Open Tailors" },
  { id: "verify", label: "Finot Verify", parent: "product", text: "Checks payments against the bank's own receipt. In development.", href: "/work/finot-verify", cta: "Open Finot Verify" },
  { id: "finot", label: "Finot Technologies", parent: "ayal", text: "The company I co-founded with two classmates, in 2026.", href: "/finot", cta: "Visit Finot" },
  { id: "lab", label: "Experiments", parent: "ayal", text: "Prototypes, learning projects and practice.", href: "/experiments", cta: "Laboratory" },
  { id: "pro", label: "Professional experience", parent: "ayal", text: "Simtrak Solutions (remote, India) and Bekur Technologies (Bahir Dar).", href: "/about#archive", cta: "Archive" },
];

/* Tailors workspace: each hotspot reveals a real screen + what it does */
export const workspace = [
  { id: "measure", label: "Measurement sheet", screen: "/work/tailors-measurements.webp", capability: "Measurements per garment, in centimetres or inches, saved with the customer." },
  { id: "orders", label: "Order records", screen: "/work/tailors-orders.webp", capability: "Orders by stage, from waiting to delivered, including group orders for weddings and families." },
  { id: "progress", label: "Sewing progress", screen: "/work/tailors-order-detail.webp", capability: "Assign a tailor, follow progress, and see what's paid and what's owed on each order." },
  { id: "money", label: "Payments & shop finances", screen: "/work/tailors-home.webp", capability: "Deposits and payments in cash, telebirr or CBE; ready-made sales and daily totals on the home screen." },
  { id: "staff", label: "Staff", screen: "/work/tailors-staff.webp", capability: "Owner, sales and tailors each sign in with their own PIN and see only what they need." },
  { id: "language", label: "Amharic", screen: "/work/tailors-order-amharic.webp", capability: "The whole app switches between Amharic and English." },
];

export const engineering = [
  { id: "tenancy", title: "Multi-tenant", text: "Every shop is its own organization in PostgreSQL. The NestJS API scopes each request to one shop, and isolation is checked by test scripts." },
  { id: "offline", title: "Offline-first", text: "Orders and payments save on the phone first. A local queue sends them when the connection returns; local records use temporary IDs that map to server IDs on sync." },
  { id: "idempotency", title: "Idempotency", text: "Payments, expenses and stock changes are idempotent, so a request replayed after a dropped connection is never recorded twice." },
  { id: "roles", title: "Roles & auth", text: "Phone and PIN sign-in, JWT, role guards. PINs live in Android Keystore-backed storage and are bcrypt-hashed on the server, with lockout and throttling." },
  { id: "pilot", title: "Real feedback", text: "Built alongside a working tailoring shop. During the pilot we added a tailor role, removed a manager role and simplified the screens before release." },
];

export const finotPage = {
  line: "Websites, mobile applications and business software designed around real needs.",
  how: "Three classmates who first shipped software together at university, on the cafeteria order system that's still in use.",
  me: "I build across the stack: the Flutter apps, the NestJS APIs and the PostgreSQL data, and the product decisions around them.",
  outputs: [
    { name: "Tailors", note: "Released", href: "/work/tailors" },
    { name: "Finot Verify", note: "In development", href: "/work/finot-verify" },
    { name: "Client work", note: "Websites & business software", href: "https://finot.tech" },
  ],
};

export const philosophy = [
  "Working software and software that fits the room are not the same thing.",
  "Build the one loop that matters first.",
  "Offline is the normal case, not the edge case.",
];

/* ------------------------------------------------------------------ */
/* v6: Made to Measure                                                */
/* ------------------------------------------------------------------ */

export const madeToMeasure = {
  identity: ["Software engineer", "Product builder", "Creative thinker"],
  statement: "I turn ideas into things that work.",
};

// The notches the thread can be stitched through on the homepage.
export const notches = [
  { id: "workshop", label: "Workshop", href: "/work", line: "Tailors, Finot Verify, Storewise and the cafeteria system.", links: ["Finot", "Archive"] },
  { id: "archive", label: "Archive", href: "/about#archive", line: "2021 to now: Bahir Dar University, Simtrak, Bekur, Finot.", links: ["Workshop", "Person"] },
  { id: "lab", label: "Laboratory", href: "/experiments", line: "Prototypes, learning projects and practice, with code and demos.", links: ["Workshop"] },
  { id: "finot", label: "Finot", href: "/finot", line: "The company I co-founded. Tailors is ours; Finot Verify is next.", links: ["Workshop", "Archive"] },
  { id: "person", label: "The person", href: "/about", line: "Photo, story, and what I hold on to.", links: ["Archive"] },
];

export const glance = [
  { k: "Role", v: "Software engineer · co-founder, Finot Technologies" },
  { k: "Builds", v: "Full-stack web and Flutter apps" },
  { k: "Stack", v: "Flutter · NestJS · PostgreSQL · React · Next.js · FastAPI" },
  { k: "Experience", v: "Finot (2026—) · Bekur (2025) · Simtrak, remote (2024—25)" },
  { k: "Education", v: "B.Sc. Software Engineering, Bahir Dar University · 3.92" },
  { k: "Based in", v: "Bahir Dar, Ethiopia · UTC+3" },
];
