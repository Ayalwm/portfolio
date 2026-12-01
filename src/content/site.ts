// All site copy lives here. One job per page:
//   Home: who + curiosity · Work: what I built and my part · Tailors: the full case
//   Finot Verify: the product and its status · About: perspective · Archive: chronology
//   Finot: the company · Experiments: exploration · Contact: reach me.
// Say a thing in full once; elsewhere, point to it. Only verifiable facts.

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

export type Experiment = {
  name: string;
  note: string;
  kind: "Prototype" | "Learning" | "Practice";
  stack: string;
  year: string;
  href: string;
  image?: string;
};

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

export const portrait = {
  src: "/work/ayal-portrait.webp",
  width: 883,
  height: 1041,
  alt: "Portrait of Ayalnesh Worku Belete",
};

/* Navigation ------------------------------------------------------------ */

export const destinations = [
  { n: "01", name: "Workshop", href: "/work", note: "Products & work", swatch: "#173a2b" },
  { n: "02", name: "Archive", href: "/about#archive", note: "The journey", swatch: "#c2410c" },
  { n: "03", name: "Laboratory", href: "/experiments", note: "Experiments", swatch: "#1d1c1a" },
  { n: "04", name: "Finot", href: "/finot", note: "The company", swatch: "#061e3f" },
  { n: "05", name: "About", href: "/about", note: "The person", swatch: "#ebe4d6" },
  { n: "06", name: "Contact", href: "/contact", note: "Say hello", swatch: "#e0a54a" },
];

/* Home ------------------------------------------------------------------ */

export const madeToMeasure = {
  identity: ["Software engineer", "Product builder", "Creative thinker"],
  statement: "I turn ideas into things that work.",
};

// Notches for the thread: where each one leads, in a line, and what it connects to.
export const notches = [
  { id: "workshop", label: "Workshop", href: "/work", line: "Four things I built, from a university cafeteria to Google Play.", links: ["Finot", "Archive"] },
  { id: "archive", label: "Archive", href: "/about#archive", line: "Eight swatches, 2021 to now.", links: ["Workshop", "Person"] },
  { id: "lab", label: "Laboratory", href: "/experiments", line: "Where I try a stack before I trust it.", links: ["Workshop"] },
  { id: "finot", label: "Finot", href: "/finot", line: "The company behind Tailors and Finot Verify.", links: ["Workshop", "Archive"] },
  { id: "person", label: "The person", href: "/about", line: "A photo, a few beliefs, and how I like to work.", links: ["Archive"] },
];

// Short labels for the homepage cutting list. The detail lives on /work and the case studies.
export type WorkItem = {
  id: string;
  name: string;
  cut: string;
  status: string;
  stack: string;
  href: string;
};

export const workList: WorkItem[] = [
  { id: "tailors", name: "Tailors", cut: "The flagship. Software for tailoring shops.", status: "On Google Play", stack: "Flutter · NestJS · PostgreSQL", href: "/work/tailors" },
  { id: "finot-verify", name: "Finot Verify", cut: "Is this payment real? Asked before the goods leave.", status: "In development", stack: "Flutter · FastAPI", href: "/work/finot-verify" },
  { id: "storewise", name: "Storewise", cut: "A year on a remote team in India.", status: "Internship", stack: "Next.js · FastAPI", href: "/work#storewise" },
  { id: "cafeteria", name: "Cafeteria Order System", cut: "The first one. Still running.", status: "In use", stack: "MERN", href: "/work#cafeteria" },
];

// The envelope back: everything a recruiter needs at a glance.
export const glance = [
  { k: "Role", v: "Software engineer · co-founder, Finot Technologies" },
  { k: "Builds", v: "Full-stack web and Flutter apps" },
  { k: "Stack", v: "Flutter · NestJS · PostgreSQL · React · Next.js · FastAPI" },
  { k: "Experience", v: "Finot (2026—) · Bekur (2025) · Simtrak, remote (2024—25)" },
  { k: "Education", v: "B.Sc. Software Engineering, Bahir Dar University · 3.92" },
  { k: "Based in", v: "Bahir Dar, Ethiopia · UTC+3" },
];

/* Work (summaries + my part; the full story is on each case study) ------- */

export const workshop = {
  tailors: {
    summary: "I built the app, the API and the data model for a shop app that has to keep working when the internet doesn't.",
    capabilities: ["Offline sync", "Multi-tenant API", "Roles & PINs", "Amharic / English"],
  },
  verify: {
    summary: "One question for a shop at the counter: has this payment really happened? We're building the answer.",
  },
  storewise: {
    summary:
      "A remote, part-time internship with Simtrak's team in India on their B2B platform. I built error reporting across the React/Next.js and FastAPI code, plus features, API work and fixes.",
  },
  cafeteria: {
    summary:
      "Built with two classmates for our university staff cafeteria. The cashier prints a slip and the waiters follow the paper, not an app. It ran for two years, then the library cafeteria bought it.",
    meta: "Full-stack, team of three · MongoDB · Express · React · Node.js · 2024—25",
  },
};

/* Tailors case study ---------------------------------------------------- */

export const tailorsShort = {
  line: "A shop app for tailoring businesses: customers, measurements, orders, payments and staff. Works offline, in Amharic and English.",
  facts: [
    { k: "Role", v: "Co-founder · app, API, data" },
    { k: "Stack", v: "Flutter · NestJS · PostgreSQL" },
    { k: "Status", v: "On Google Play, Android" },
    { k: "Year", v: "2026" },
  ],
};

export const tailorsCase = {
  problem:
    "In a tailor shop, one order lives in many places: the customer's measurements, the agreed price, the deposit, who is sewing it and when it's due. Spread across notebooks and memory, things slip between the counter and the sewing table.",
  users: [
    { who: "Owner", what: "Sees money, orders and staff on one screen." },
    { who: "Sales", what: "Takes orders and payments at the counter." },
    { who: "Tailor", what: "Gets a personal work queue." },
  ],
  loop: [
    { step: "Customer", note: "Found by phone" },
    { step: "Measure", note: "Per garment" },
    { step: "Order", note: "Price, deposit, date" },
    { step: "Sew", note: "Assigned tailor" },
    { step: "Pick up", note: "Balance paid" },
  ],
  loopNote: "The pilot had one test: a shop runs this loop without our help.",
  tradeoffs: [
    { choice: "One app for every role", cost: "Role guards everywhere, in exchange for one install and one update path." },
    { choice: "Android first", cost: "iOS comes later: one platform done properly before two." },
    { choice: "Photos outside the database", cost: "One more service to run: uploads go to disk or S3-compatible storage, never into PostgreSQL." },
    { choice: "One loop before the wishlist", cost: "Features like SMS and customer links wait until the loop works." },
  ],
  lessons: [
    { title: "Sync was the hard part", text: "The biggest round of fixes before release was in sync: temporary IDs, retries, unsent work after sign-out." },
    { title: "Fewer roles, clearer screens", text: "During the pilot we added a tailor role, removed a manager role and simplified the screens before release." },
  ],
};

// Pick something on the desk; the phone shows the real screen behind it.
export const workspace = [
  { id: "measure", label: "Measurement sheet", screen: "/work/tailors-measurements.webp", capability: "Measurements per garment, in centimetres or inches, saved with the customer." },
  { id: "orders", label: "Order records", screen: "/work/tailors-orders.webp", capability: "Every order by stage, from waiting to delivered, including group orders for weddings and families." },
  { id: "progress", label: "Sewing progress", screen: "/work/tailors-order-detail.webp", capability: "Who is sewing it, how far along it is, and what's still owed." },
  { id: "money", label: "Payments & shop finances", screen: "/work/tailors-home.webp", capability: "Deposits in cash, telebirr or CBE, ready-made sales and the day's totals." },
  { id: "staff", label: "Staff", screen: "/work/tailors-staff.webp", capability: "Owner, sales and tailors each get their own view of the shop." },
  { id: "language", label: "Amharic", screen: "/work/tailors-order-amharic.webp", capability: "The whole app switches between Amharic and English." },
];

export const engineering = [
  { id: "tenancy", title: "Multi-tenant", text: "Every shop is its own organization in PostgreSQL. The NestJS API scopes each request to one shop, and isolation is checked by test scripts." },
  { id: "offline", title: "Offline-first", text: "Orders and payments save on the phone first. A local queue sends them when the connection returns; local records use temporary IDs that map to server IDs on sync." },
  { id: "idempotency", title: "Idempotency", text: "Payments, expenses and stock changes are idempotent, so a request replayed after a dropped connection is never recorded twice." },
  { id: "roles", title: "Auth & roles", text: "Phone and PIN sign-in, JWT and role guards. PINs live in Android Keystore-backed storage and are bcrypt-hashed on the server, with lockout and throttling." },
];

/* Finot Verify ---------------------------------------------------------- */

export const verifyShort = {
  line: "Checks an Ethiopian bank or wallet payment against the bank's own receipt page.",
  steps: [
    { title: "The customer shares a receipt", note: "A Telebirr code, a CBE link, a reference" },
    { title: "The app opens the bank's own receipt page", note: "No other verifier sees it" },
    { title: "The shop sees if it's genuine", note: "Before handing anything over" },
  ],
  note: "Still being built. It grows out of the payment verification work I did in 2025.",
};

/* Finot ----------------------------------------------------------------- */

export const finotPage = {
  line: "Websites, mobile applications and business software designed around real needs.",
  how: "Founded in August 2026 by three classmates from Bahir Dar University.",
  me: "I build across the stack: the Flutter apps, the NestJS APIs and the PostgreSQL data, and the product decisions around them.",
  outputs: [
    { name: "Tailors", note: "Released", href: "/work/tailors" },
    { name: "Finot Verify", note: "In development", href: "/work/finot-verify" },
    { name: "Client work", note: "Websites & business software", href: "https://finot.tech" },
  ],
};

/* About (perspective) + Archive (chronology) ---------------------------- */

export const aboutShort = {
  paragraphs: [
    "I'm Ayalnesh Worku Belete, Ayal to most people. I studied Software Engineering at Bahir Dar University and graduated in 2026.",
    "Most of what I know about building software I learned by putting it in front of the people who use it: a cafeteria cashier, a tailoring shop, a team in another time zone.",
    "Today I build products end to end at Finot Technologies, mostly in Flutter, NestJS and PostgreSQL.",
  ],
};

export const philosophy = [
  "Working software and software that fits the room are not the same thing.",
  "Build the one loop that matters first.",
  "Offline is the normal case, not the edge case.",
];

export const curiosities = ["Software architecture", "Product development", "Entrepreneurship", "Technology", "New ideas"];

export type ArchiveStage = { year: string; month?: string; title: string; where: string; text: string; kind: "study" | "work" | "build" | "company" };

// Every entry comes from the CV or the project repositories.
export const archive: ArchiveStage[] = [
  { year: "2021", title: "Software Engineering begins", where: "Bahir Dar University", text: "A five-year B.Sc. programme, taught in English.", kind: "study" },
  { year: "2024", title: "The first system in use", where: "Staff cafeteria, BDU", text: "An order system built with two classmates replaces paper orders. It later moves to the library cafeteria.", kind: "build" },
  { year: "2024", month: "Oct", title: "Remote, with a team in India", where: "Simtrak Solutions · Storewise", text: "Part-time internship on a React/Next.js and FastAPI product. Error reporting into Mattermost.", kind: "work" },
  { year: "2025", month: "Jul", title: "Payments, verified", where: "Bekur Technologies", text: "Payment verification for CBE, BOA and Telebirr, and mobile screens from Figma.", kind: "work" },
  { year: "2026", month: "Jun", title: "Graduated", where: "Bahir Dar University", text: "B.Sc. Software Engineering, CGPA 3.92 / 4.00.", kind: "study" },
  { year: "2026", month: "Aug", title: "Finot Technologies", where: "Bahir Dar", text: "Co-founded with the same two classmates from the cafeteria project.", kind: "company" },
  { year: "2026", month: "Oct", title: "Tailors ships", where: "Google Play", text: "A shop app for tailors, built alongside a working shop and released on Android.", kind: "build" },
  { year: "2026", month: "Nov", title: "Finot Verify, in progress", where: "Finot Technologies", text: "Checking payments at the source, before goods leave the counter. Still being built.", kind: "build" },
];
