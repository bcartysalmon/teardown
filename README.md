# Teardown — teardown.com.au

Static Next.js site (App Router, TypeScript, Tailwind v4). See `BRIEF.md`, `DESIGN.md` and `CLAUDE.md`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # validates content/ against content/schema.ts, then builds
```

## Routes
- `/`: home page
- `/teardowns`: every card
- `/teardowns/[slug]`: one page per `content/teardowns/*.json` with `status: "published"`

## Content
- Add a teardown: drop `content/teardowns/<slug>.json` (file name must match `slug`).
- Upcoming cards: `content/placeholders.json` (not clickable).
- Screenshots: put files in `public/screens/<slug>/` and set `src` to `/screens/<slug>/<file>.png`.
- `lib/content.ts` holds a zod copy of `content/schema.ts`. If the two drift apart, the TypeScript build fails. Bad content fails the build with the file and field named.

## Deploy
Import the repo in Vercel. No env vars needed.
