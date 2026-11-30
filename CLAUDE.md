# Teardown — teardown.com.au

Teardown publishes UX teardowns of everyday Australian digital jobs (submit a claim, renew a licence, move house with your energy provider). Each teardown follows one job across a few brands, screen by screen, scores every stage, and gives a concrete fix for every problem.

Positioning: incumbents (iSky/RFI, Corporate Insight, Keynova) tell you **what launched**. Teardown tells you **whether it works**.

## Stack

- Next.js (App Router, TypeScript), deployed on Vercel
- Tailwind CSS for styling
- Content: typed JSON files in `content/teardowns/` for now (see `content/schema.ts`). Supabase comes later for subscribers and gated content.
- Later: Supabase (auth + subscriber data), Stripe (subscriptions), Resend (email, change alerts)
- Repo on GitHub under `bcartysalmon`

## Design rules (see `DESIGN.md` for tokens)

- Greyscale, brutalist: off-white ground, near-black ink, thick black rules and borders, no rounded corners, no shadows, no gradients.
- Colour is reserved for scores only: green = works (4–5), amber = OK (3), red = friction (1–2).
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels, metadata, buttons).
- `design-reference/*.dc.html` are the approved mockups. They use a custom canvas format (`<x-dc>`, `{{holes}}`, `<sc-for>`), so read them for layout, copy and styling only. Do not copy their runtime or syntax into the app.

## Voice rules

- Plain English or it's broken. Short sentences, no jargon in customer-facing copy.
- Tough on the experience, generous to the team. Critique the screen, never the people.
- Every friction point published has a fix beside it.
- Placeholder facts use `[square brackets]`. Never invent stats, brand names or dates.

## Conventions

- Server components by default; client components only where there is interaction (screen panel, playback).
- Accessible by default: real `<button>` and `<a>`, labels on icon-only buttons, 4.5:1 text contrast, touch targets ≥ 44px.
- Mobile works: the screens panel becomes a bottom sheet under 1024px.
- Keep components small and named after the content model (`JourneyLine`, `StageBlock`, `ScreenPanel`).
