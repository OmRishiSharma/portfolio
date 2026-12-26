# Portfolio redesign — progress

**Status: all checkpoints complete (verified, see "Verification").** Git was initialised on 2026-12-26 and pushed to github.com/OmRishiSharma/portfolio (branch main); the original source is backed up in `.legacy/src-original/` (git-ignored, excluded from tsc/eslint).

## Stack
Next.js 16.5.0 (App Router, Turbopack) · React 19.3.1 · Tailwind CSS 4.3.5 · Motion 15.0.3 (`motion/react`) · Anime.js **5.1.0** (v4-style API: `animate`, `createTimeline`, `stagger`, `svg.createDrawable`, `svg.createMotionPath`, `createScope`) · Bricolage Grotesque + JetBrains Mono (Fontsource files via `next/font/local`).
Removed (no longer used): gsap, three, @react-three/*. `npx motion-ai` was not run (optional tooling; Motion installed directly).

## Architecture
```
src/app            layout (metadata, JSON-LD, fonts, preload flag), page, globals.css (design tokens), sitemap, robots, api/contact
src/data           portfolio.ts  — ALL content lives here (edit this, not components)
src/lib            motion.ts (easing/durations), anime.ts (lazy Anime loader, reduced-motion helper)
src/components     Navbar, Footer, Preloader
src/components/ui  Reveal/RevealText, Magnetic, Cursor, ScrollProgress, SectionHead, SystemMap (Anime SVG), ProjectVisual
src/components/sections  Hero, Marquee, About, Skills, Projects, Experience, Capabilities, Process, Contact
```
Motion = reveals, scroll/parallax, nav, hover, layout. Anime.js = preloader timeline, hero SVG draw + motion-path packets, process progress line. Native scrolling (no Lenis).

## Needs your input (nothing is faked)
| Item | Where |
|---|---|
| Project screenshots: `/public/projects/shopsphere.jpg`, `senior-junior-connect.jpg`, `wanderlust.jpg` (16:10), then set `screenshot` in `portfolio.ts` | placeholders shown until set |
| Repo-specific GitHub URLs (currently the profile URL for all 3) | `projects[].githubUrl` |
| Live demo URLs (shown as "not deployed yet") | `projects[].liveUrl` |
| Production domain → env `NEXT_PUBLIC_SITE_URL` (canonical, sitemap, OG) | defaults to localhost |
| Contact form delivery: set `RESEND_API_KEY` (+`CONTACT_FROM_EMAIL`) or `CONTACT_WEBHOOK_URL`; until then the form says so and opens the visitor's mail app | `src/app/api/contact/route.ts` |
| "Medical Hospital Management System" project was named in the brief but is NOT in the repo/resume, so it is not shown | add to `projects[]` if real |
| Social-share image (`opengraph-image`) not created | optional |
| Availability line wording | `availability` (based on resume "Seeking … roles") |

## Unused legacy assets (safe to delete when ready)
`public/frames/` (118 frames, 16 MB), `public/images/*` (stock/AI imagery from the old site), root folder `Remove_smoke_from_video_…/`.
