# Ayalnesh Worku Belete — portfolio

The personal website of **Ayalnesh Worku Belete (Ayal)**: software engineer, product builder and co-founder of Finot Technologies.

**Live:** https://portfolio-ayal.vercel.app/

An editorial, multi-page site: warm ivory paper, Instrument Serif display type with Geist for text, a 12-column grid, and quiet entrance motion. Motion is opt-in: content is visible by default, and animations only run when the page is on screen and the visitor hasn't asked for reduced motion.

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero with a short status block, three featured projects, an About preview with photo, contact call to action |
| `/work` | Directory of all projects, plus full stories for Storewise and the Cafeteria Order System |
| `/work/tailors` | Tailors case study: screens, workflow, architecture, sync and idempotency, auth, stack, pilot changes, lessons |
| `/work/finot-verify` | Finot Verify, clearly marked as in development |
| `/experiments` | Smaller builds: prototypes, learning projects and practice, with code and demos |
| `/about` | Photo and story, education and training, Finot Technologies (the company), experience, toolkit, curiosities |
| `/contact` | Email, LinkedIn, GitHub, CV download |

All routes are statically generated, so they work when opened directly on Vercel. Navigation, footer and scroll reveals live in `src/app/layout.tsx`.

## Editing content

All copy lives in [`src/content/site.ts`](src/content/site.ts): page titles and descriptions (`pages`), the project directory (`directory`, `featuredIds` for the homepage), the Tailors and Finot Verify pages, experiments, experience, education, skills, curiosities and links. To add an experiment, add an entry at the top of `experiments`. The CV is `public/Ayalnesh-Worku-Belete-CV.pdf`. Layout components in `src/components/` read from it, so content changes never touch layout code. Images live in `public/work/`.

## Tech

Next.js (App Router) · React · TypeScript · Tailwind CSS · Lucide icons. No other runtime dependencies.

SEO: a unique title, description, canonical URL and Open Graph tags per page (`src/lib/seo.ts`); per-page structured data plus breadcrumbs; a generated share image (`src/app/opengraph-image.tsx`); JSON-LD `Person`, `WebSite` and `ProfilePage`; `sitemap.xml`; a `robots.txt` that allows Googlebot, Bingbot and AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot); and `llms.txt`. Content is in the static HTML, and scroll reveals only hide content when JavaScript is running.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build && npm start`.

## Google Search Console

The site is verified with the HTML tag method; the code is `googleSiteVerification` in `src/content/site.ts`. Keep it there, or Search Console will lose ownership. The sitemap is `https://portfolio-ayal.vercel.app/sitemap.xml`.
