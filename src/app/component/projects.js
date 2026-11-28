// Projects shown in the "Selected Work" carousel, most important first.
// `image` is optional: projects without one get a generated title card.
export const projects = [
  {
    name: "Tibeb (Tailors on Google Play)",
    description: `A bilingual (Amharic/English) shop-management app for tailoring businesses:
      orders, measurements, payments and staff roles. Offline-first, with idempotent sync so
      orders and payments are never duplicated or lost. I build the Flutter app, the NestJS
      API and the PostgreSQL data model at Finot Technologies.`,
    link: "",
    tags: ["Flutter", "NestJS", "PostgreSQL", "Docker"],
    image: "/image/tibeb.png",
  },
  {
    name: "Cafeteria Order Management System",
    description: `Built with two classmates to replace paper orders and manual totals at our
      university staff cafeteria. The cashier enters orders and prints slips; managers handle
      menu, pricing and reports. It ran for two years, then the library cafeteria bought it,
      and it is still in use.`,
    link: "",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    image: "/image/oms.jpg",
  },
  {
    name: "Payment Verification API",
    description: `Verifies CBE, Bank of Abyssinia and Telebirr payments from a transaction ID
      or a receipt screenshot, and returns sender, receiver, amount and date. Uses OCR,
      QR scanning, PDF parsing and a headless browser. Also built as a Laravel version.`,
    link: "https://github.com/Ayalwm/payment_verification",
    tags: ["FastAPI", "Python", "OCR", "Playwright", "Laravel"],
  },
  {
    name: "Error Reporting to Mattermost",
    description: `At Simtrak, I connected the shared React/Next.js and FastAPI codebases so
      errors and stack traces post straight to the team's Mattermost channel through an
      incoming webhook. Issues got traced faster, with no manual reporting.`,
    link: "",
    tags: ["Next.js", "FastAPI", "Webhooks"],
    image: "/image/mattermost.png",
  },
  {
    name: "Storewise",
    description: `Worked on the Storewise web app with Simtrak's remote team: redesigned key
      UI components and built an API to raise file upload limits per user, with validation
      on both the frontend and backend.`,
    link: "https://storewise.in/",
    tags: ["Next.js", "FastAPI"],
    image: "/image/storewise.png",
  },
  {
    name: "Guesthouse Management API",
    description: `REST API for a small guesthouse: rooms, guests and bookings, with JWT login,
      role-based access, bookings by date and status updates.`,
    link: "https://github.com/Ayalwm/guesthouse_backend",
    tags: ["NestJS", "TypeORM", "PostgreSQL", "JWT"],
  },
  {
    name: "Customer Support Ticket System",
    description: `Customers open support tickets and chat with staff in real time. Includes
      ticket status updates, reviews and scheduled email reminders.`,
    link: "https://github.com/Ayalwm/customer_support",
    tags: ["Django", "Channels", "Redis", "Celery"],
    image: "/image/ticket.png",
  },
  {
    name: "Task Manager",
    description: `A task board where users create, clone, edit and delete tasks, with
      session storage so tasks survive a refresh. Built in two days as an internship
      assessment.`,
    link: "https://task-manager-lac-kappa.vercel.app/boards",
    tags: ["React"],
    image: "/image/task.png",
  },
  {
    name: "Rick and Morty Explorer",
    description: `My first Vue.js project: browse characters, episodes and locations from the
      Rick and Morty GraphQL API, with a detail page for each.`,
    link: "https://ricky-and-morty-ashy.vercel.app/",
    tags: ["Vue", "GraphQL", "Tailwind CSS"],
    image: "/image/ricky.png",
  },
  {
    name: "AI Poem Generator",
    description: `Type a topic and get a short poem written by the SheCodes AI API, typed out
      line by line.`,
    link: "https://poem-generator-two.vercel.app/",
    tags: ["JavaScript", "AI API"],
    image: "/image/poem.png",
  },
  {
    name: "Weather App",
    description: `Search any city and see its current temperature, conditions, humidity and
      wind from a live weather API.`,
    link: "https://week7-ochre-tau.vercel.app/",
    tags: ["JavaScript", "REST API"],
    image: "/image/weather.png",
  },
];
