# Quality audit — December 2026

What was wrong, what changed. Measured from the rendered pages, not the source.

## Repetition (fixed)

| Finding | Fix |
| --- | --- |
| Finot Verify described almost verbatim on Home, Work and its own page (15 shared 5-word phrases) | Home: a one-line question. Work: why it exists. Its page: what it does |
| Tailors summary near-identical on Home, Work and the case study | Home: "the flagship". Work: my part + capabilities. Case study: the full story |
| Cafeteria story told in full three times (Work, Finot, About) | Told once on Work; Finot and About no longer retell it |
| About retold the chronology the Archive shows directly below | About is perspective; the Archive is the timeline |
| Archive showed each title three times on one screen | Swatch + tag only |
| "Real" used 10 times | 5, each deliberate |
| PINs explained in the workspace and in engineering | Workspace is user-facing; engineering covers auth |

Cross-page repeated 5-word phrases: **21 → 2** (both the deliberate status label "In development · not launched").

## Labels and hierarchy (fixed)

- Numbering contradicted itself (nav "01 / Workshop" vs page "Piece 02"); page labels repeated the nav label ("05 · About"). Removed; the nav is the single source of numbering.
- Fewer mono micro-labels; quiet sections (problem, About) contrast with loud ones (hero, Laboratory).

## Substance (added)

The Tailors case study was engineering-only. It now covers the problem, who it is for, the loop the pilot was built around, the workspace, engineering, trade-offs and what the pilot taught — each said once.

## Interaction, accessibility, code

- Finot Verify receipt asked visitors to hover (nothing on touch); it now scans on its own and stops with reduced motion.
- The Index overlay now makes the page behind it inert, so keyboard focus can't escape.
- Content file 842 → ~360 lines; 18 unused exports and one unused component removed.
- Share image updated to the current identity.

## Checked

All 8 routes 200, one h1 each, unique titles and canonicals; all internal links and images load; no console errors; no horizontal overflow at 375px on any route; production build clean.

## Flagged for Ayal (not guessed)

- The Google Play listing for `tech.finot.tailors` returns 404 publicly, so "On Google Play" can't be linked.
- The CV PDF uses ayalneshworku03@gmail.com; the site uses ayalworku.17@gmail.com.
- No written feedback from the tailoring shop exists in the repos; a real quote would strengthen the case study.
