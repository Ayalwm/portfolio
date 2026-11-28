# Ayalnesh Worku Belete — portfolio

The personal website of **Ayalnesh Worku Belete (Ayal)**: software engineer, product builder and co-founder of Finot Technologies.

**Live:** https://portfolio-ayal.vercel.app/

An editorial, single-page site: warm ivory paper, Instrument Serif display type with Geist for text, a 12-column grid, and quiet motion (masked headline reveal, scroll reveals, hover details) that switches off for people who prefer reduced motion.

## Sections

1. **Hero**: who I am in three lines
2. **Selected work**: an immersive case study for Tailors (problem, workflow, engineering decisions, pilot changes), then story-led entries for Finot Verify, Finot Technologies, Storewise and the Cafeteria Order System
3. **Experiments**: smaller builds labelled Prototype, Learning or Practice, with a hover preview
4. **About** and **Experience**
5. **Toolkit**: skills grouped by area
6. **Things I'm curious about**
7. **Contact**: email, LinkedIn, GitHub and a downloadable CV

## Editing content

All copy lives in [`src/content/site.ts`](src/content/site.ts): the Tailors case study, projects, experiments, experience, education, skills, curiosities and links. To add an experiment, add an entry at the top of `experiments`. The CV is `public/Ayalnesh-Worku-Belete-CV.pdf`. Layout components in `src/components/` read from it, so content changes never touch layout code. Images live in `public/work/`.

## Tech

Next.js (App Router) · React · TypeScript · Tailwind CSS · Lucide icons. No other runtime dependencies.

SEO: title, description, canonical and Open Graph tags; a generated share image (`src/app/opengraph-image.tsx`); JSON-LD `Person`, `WebSite` and `ProfilePage`; `sitemap.xml`; a `robots.txt` that allows Googlebot, Bingbot and AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot); and `llms.txt`. Content is in the static HTML, and scroll reveals only hide content when JavaScript is running.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build && npm start`.

## Google Search Console

The site is verified with the HTML tag method; the code is `googleSiteVerification` in `src/content/site.ts`. Keep it there, or Search Console will lose ownership. The sitemap is `https://portfolio-ayal.vercel.app/sitemap.xml`.
