# Ayalnesh Worku Belete — portfolio

The personal website of **Ayalnesh Worku Belete (Ayal)**: software engineer, product builder and co-founder of Finot Technologies.

**Live:** https://portfolio-ayal.vercel.app/

An editorial, multi-page site: warm ivory paper, Instrument Serif display type with Geist for text, a 12-column grid, and quiet entrance motion. Motion is opt-in: content is visible by default, and animations only run when the page is on screen and the visitor hasn't asked for reduced motion.

## Pages

| Route | Room |
| --- | --- |
| `/` | Entrance: a Three.js lattice in a dark space, the name, and an interactive map of the work |
| `/work` | Workshop: each project as its own installation (Tailors desk, Verify receipt scan, Storewise error path) |
| `/work/tailors` | Tailors: a tailoring workspace that reveals real app screens, and the engineering decisions by layer |
| `/work/finot-verify` | Finot Verify, in development: the concept, in its own dark green and gold |
| `/experiments` | Laboratory: a live canvas sketch and draggable experiment specimens |
| `/finot` | Finot Technologies: the company and how my work connects to it |
| `/about` | The quiet room (photo, story, principles) and the Archive, an interactive record of the journey |
| `/contact` | Email, CV, LinkedIn, GitHub |

The 3D scene loads lazily after the page, pauses when off-screen, and falls back to a static drawing without WebGL. Motion is opt-in and respects reduced-motion settings. Navigation is a floating Index (it inverts over any background).

All routes are statically generated, so they work when opened directly on Vercel. Navigation, footer and scroll reveals live in `src/app/layout.tsx`.

## Editing content

All copy lives in [`src/content/site.ts`](src/content/site.ts): page titles and descriptions (`pages`), the project directory (`directory`, `featuredIds` for the homepage), the Tailors and Finot Verify pages, experiments, experience, education, skills, curiosities and links. To add an experiment, add an entry at the top of `experiments`. The CV is `public/Ayalnesh-Worku-Belete-CV.pdf`. Layout components in `src/components/` read from it, so content changes never touch layout code. Images live in `public/work/`.

## Tech

Next.js (App Router) · React · TypeScript · Tailwind CSS · Three.js (lazy-loaded) · Lucide icons.

SEO: a unique title, description, canonical URL and Open Graph tags per page (`src/lib/seo.ts`); per-page structured data plus breadcrumbs; a generated share image (`src/app/opengraph-image.tsx`); JSON-LD `Person`, `WebSite` and `ProfilePage`; `sitemap.xml`; a `robots.txt` that allows Googlebot, Bingbot and AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot); and `llms.txt`. Content is in the static HTML, and scroll reveals only hide content when JavaScript is running.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build && npm start`.

## Google Search Console

The site is verified with the HTML tag method; the code is `googleSiteVerification` in `src/content/site.ts`. Keep it there, or Search Console will lose ownership. The sitemap is `https://portfolio-ayal.vercel.app/sitemap.xml`.
