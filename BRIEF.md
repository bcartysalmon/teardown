# Build brief — Teardown website v1

Goal: a fast, static Next.js site with the home page and one working teardown article, built from the content files. No auth or payments yet; the subscriber split is shown but not enforced.

Approved mockups: `design-reference/Home.dc.html`, `design-reference/Article.dc.html`, `design-reference/JourneyLine.dc.html`. Match their layout, copy and styling. Tokens are in `DESIGN.md`.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Home page |
| `/teardowns/[slug]` | Teardown article, statically generated from `content/teardowns/*.json` |
| `/teardowns` | Optional for v1: the full grid of cards (same cards as the home page) |

Placeholder and coming-soon cards (`content/placeholders.json`) are not clickable. Show their status label instead.

## Home page (`/`)

1. **Header**: "Teardown" wordmark (links to `/`), nav: Teardowns, Industries, How we judge, Subscribe (filled black button). 6px rule below.
2. **Hero**: mono eyebrow "AUSTRALIAN DIGITAL EXPERIENCES, TORN DOWN"; headline "Let's tear them down!"; intro: "We use a systematic process to analyse an app or website, assessing the user experience (UX), workflows, and strategy to see how it performs."; buttons "Read the latest teardown" and "See what subscribers get".
3. **Featured teardown**: the latest published teardown as a two-column card: label, job title, dek, brands and date on the left; its Journey Line on the right.
4. **Teardowns grid**: every published teardown plus placeholders. Card = industry, status, job, dek, 7-segment score strip, brands and date, Taste verdict chip.
5. **How we judge**: three columns: One job, three brands / Plain English or it's broken / Every problem gets a fix.
6. **Industries**: Insurance (live) plus Passports, Driver licences, Energy, Telco marked "soon".
7. **Subscribe band** (black): "They tell you what launched. We tell you if it works." Free vs subscribers list, `[PRICE]`, Subscribe button (links to `#` for now).
8. **Footer**: "TEARDOWN · TEARDOWN.COM.AU" and "Independent. Not affiliated with any brand reviewed."

## Article page (`/teardowns/[slug]`)

Two panels: article on the left, screens panel on the right.

**Article, top to bottom**
1. Header: eyebrow (industry · product · channel), H1 job title, brands, captured date, channel, Taste verdict chip; "Hide screens / Show screens" toggle.
2. Intro paragraph.
3. Summary: `JourneyLine` from stage scores, then the top three fixes as numbered cards.
4. The journey (label SUBSCRIBERS): one `StageBlock` per stage: number, name, score pill, What happens / Friction / Fix, and a "View screen" button.
5. Key opportunities (label SUBSCRIBERS): table of Fix, Stage, Impact, Effort, Done better by.
6. Taste critique: verdict word very large, then moment, got right, gave it away, fix in one line.
7. Method line in mono.

**Screens panel (client component)**
- Sticky on desktop (top 24px). Under 1024px it becomes a bottom sheet the reader can pull up.
- App/Web toggle: phone frame (270×540, 10px ink border, 36px radius) or browser frame (address bar showing `[brand].com.au/...`).
- Shows the active stage's screenshot (dashed placeholder box when `src` is null), stage name, score pill and friction line.
- Controls: previous, Play journey / Pause (advances every 1.8s, stops at the last stage), next, counter "04 / 07", and a 7-segment strip coloured by score where each segment jumps to its stage.
- Close (✕) hides the panel and the article goes full width; "Show screens" brings it back.
- **Sync (new, not in the mockup):** as the reader scrolls, the stage block nearest the top of the viewport becomes active (use IntersectionObserver). "View screen", the strip and playback also set the active stage, and the active `StageBlock` gets the 4px border.

## Components

`SiteHeader`, `SiteFooter`, `JourneyLine` (SVG, props: scores, size), `ScoreStrip`, `ScorePill`, `TeardownCard`, `FeaturedTeardown`, `StageBlock`, `TopFixes`, `OpportunitiesTable`, `TasteCritique`, `ScreenPanel`, `DeviceFrame` (app | web).

## Acceptance

- `npm run build` passes with no type errors; content is validated against `content/schema.ts` at build time.
- Pages match the mockups at 1440px and work at 390px (no horizontal scroll except inside the opportunities table).
- Keyboard: every control is a real button or link, focus is visible, icon buttons have labels.
- Lighthouse accessibility ≥ 95.
- Deploys to Vercel.

## Not in v1

Supabase auth, Stripe subscriptions, gating subscriber sections, change alerts, multi-brand switcher in the screens panel, CMS. Keep the `access` field in content so gating can be added later.

## Suggested sessions (about an hour each)

1. Scaffold Next.js + Tailwind, tokens, fonts, header/footer, content loader with schema validation.
2. Home page with cards and `JourneyLine`.
3. Article page: static sections.
4. `ScreenPanel`: device frames, playback, show/hide, mobile bottom sheet.
5. Scroll sync, accessibility pass, deploy to Vercel.
