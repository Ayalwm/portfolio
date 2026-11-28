# Ayalnesh Worku Belete — portfolio

The personal website of **Ayalnesh Worku Belete (Ayal)**: software engineer, product builder and co-founder of Finot Technologies.

**Live:** https://portfolio-ayal.vercel.app/

An editorial, single-page site: warm ivory paper, Instrument Serif display type with Geist for text, a 12-column grid, and quiet motion (masked headline reveal, scroll reveals, hover details) that switches off for people who prefer reduced motion.

## Sections

1. **Hero**: who I am in three lines
2. **Selected work**: Tailors, Finot Verify, Finot Technologies, Storewise (Simtrak Solutions), Cafeteria Order System
3. **Experiments**: smaller builds with code and live demos, with a hover preview
4. **About** and **Experience**
5. **Things I'm curious about**
6. **Contact**

## Editing content

All copy lives in [`src/content/site.ts`](src/content/site.ts): projects, experiments, experience, education, curiosities and links. Layout components in `src/components/` read from it, so content changes never touch layout code. Images live in `public/work/`.

## Tech

Next.js (App Router) · React · TypeScript · Tailwind CSS · Lucide icons. No other runtime dependencies.

SEO: metadata and Open Graph tags, a generated OG image (`src/app/opengraph-image.tsx`), JSON-LD `Person` data, `sitemap.xml` and `robots.txt`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build && npm start`.

## Google Search Console

Add the site as a URL-prefix property, choose the **HTML tag** method, and set the code as the `GOOGLE_SITE_VERIFICATION` environment variable in Vercel, then redeploy. Submit `https://portfolio-ayal.vercel.app/sitemap.xml` under Sitemaps.
