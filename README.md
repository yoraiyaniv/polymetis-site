# polymetis-site

Marketing site for the design-partner launch. One static page: hero, problem, how it works, an interactive scripted demo, the L-142 lesson card, stack diagram, trust, status, program, application form, FAQ.

**Stack:** Astro 7 + Tailwind CSS 4 + TypeScript, static output. Astro ships zero JS by default, so the page stays readable without JavaScript and initial JS is ~3 KB gzipped; the demo player (~7 KB) loads only when you scroll near it. Motion is CSS plus IntersectionObserver rather than a motion library, which keeps that budget.

## Run it

Needs **Node 22.12+** (see `.nvmrc`). If your default `node` is older, use nvm or Homebrew's Node.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/
```

Checks:

```bash
npm run lint           # ESLint
npm run format:check   # Prettier
npm run check          # astro check (type-check)
npx playwright install chromium   # first time only
npm test               # Playwright smoke tests (desktop 1440px + mobile 375px)
SCREENSHOTS=1 npx playwright test screenshots   # per-section screenshots into screenshots/
```

## Where things live

| What                                                                                                                       | File                                                     |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Name, tagline, domain, email, booking link, form provider, analytics, video, working-today / building lists, program terms | `src/config.ts`                                          |
| All page copy (one file, ready for translation later)                                                                      | `src/content.ts`                                         |
| Demo story (Mia → L-142 → Omer), simulated data                                                                            | `src/demo-script.ts`                                     |
| Sections                                                                                                                   | `src/components/*.astro`                                 |
| Colours, motion, reduced-motion rules                                                                                      | `src/styles/global.css`                                  |
| OG image (generated at build), favicon, robots.txt                                                                         | `src/pages/og.png.ts`, `favicon.svg.ts`, `robots.txt.ts` |

**Rename:** change `name` in `src/config.ts`. The page, title, OG image, favicon and demo all follow. A test fails if the name appears anywhere else in `src/`.

**Copy rules** (also enforced by a test where possible): no testimonials, customer logos, user counts or "trusted by" strips; any number must be labelled as coming from the simulated demo; third-party products are named in text only, as "works alongside"; banned: "seamless integration", "revolutionary", "game-changing", "10x", "AI-powered" as a selling point.

## Form provider

Set in the environment at build time (see `.env.example`). Nothing is hardcoded and submissions are never stored in the repo.

- `PUBLIC_FORM_PROVIDER=console` (default): no-op. Logs to the browser console and shows the success state. Use for previews.
- `PUBLIC_FORM_PROVIDER=formspree` + `PUBLIC_FORM_ENDPOINT=https://formspree.io/f/<id>`: create a free form at formspree.io, set its notification email to the founders, paste the endpoint. Tally, Basin or Getform endpoints that accept JSON POSTs work the same way.
- `PUBLIC_FORM_PROVIDER=webhook` + `PUBLIC_FORM_ENDPOINT=<url>`: POSTs JSON (`name, email, company, role, tools[], toolsOther, volume, mistake`) to any URL, e.g. a small serverless function that emails you. Allow CORS from the site's domain; return 2xx on success.

To add another provider, add a function to `providers` in `src/scripts/apply-form.ts`.

## Booking link and analytics

- `PUBLIC_SCHEDULING_URL`: your Cal.com / Calendly link. Empty = "Book a call" opens an email to the contact address.
- Analytics are off. To turn on cookie-free analytics (no banner needed), set `PUBLIC_ANALYTICS_SRC` (e.g. `https://plausible.io/js/script.js`) and `PUBLIC_ANALYTICS_DOMAIN`.

## Demo video

Put the MP4 in `public/` (e.g. `public/demo.mp4`) and set `demoVideo.src: '/demo.mp4'` in `src/config.ts` (optionally a `poster`). It uses `preload="none"`, so nothing downloads until someone presses play. Until then the Video tab shows a placeholder.

## Deploy (founders do this; no accounts were created)

**Vercel** (recommended):

1. vercel.com → Add New Project → import `yoraiyaniv/polymetis-site`. Framework preset: Astro (auto-detected). Build `npm run build`, output `dist`.
2. Settings → Environment Variables: add the `PUBLIC_*` values from `.env.example` for Production and Preview.
3. Every PR then gets a preview URL automatically.
4. When the name is final: buy the domain, add it under Settings → Domains, follow the DNS instructions, then update `domain` in `src/config.ts` (used for canonical URLs, the sitemap and OG tags).

Netlify or Cloudflare Pages work the same way: build `npm run build`, publish directory `dist`, Node 22.

## Before launch: `TODO: founders confirm`

All in `src/config.ts` unless noted.

- [ ] Product name (working name "Polymetis") and tagline
- [ ] Domain (placeholder `https://polymetis.example`)
- [ ] Contact email (placeholder `hello@polymetis.example`)
- [ ] Scheduling link (`PUBLIC_SCHEDULING_URL`; falls back to email)
- [ ] Form provider and endpoint (`PUBLIC_FORM_PROVIDER`, `PUBLIC_FORM_ENDPOINT`)
- [ ] "Working today" and "Building with design partners" lists (may change after the demo work lands)
- [ ] Program terms: 20–50 tickets, one contact, weekly 15-minute call, Week 0 audit, "Weeks 1–6" live period (a proposal), early-partner terms
- [ ] FAQ answers in `src/content.ts`, especially data handling, models and "Free for design partners"
- [ ] The 36-second demo video file
- [ ] Privacy policy and terms URLs (`legal` in config; footer shows them once set)
