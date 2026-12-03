# Project instructions: Vibe Coding lecture assignment

A one-page startup landing site, live on a public link and working on a phone.

## Startup

- Name: **Kottu Express**
- Idea: late-night kottu delivered hot from nearby street-food stalls
- Tagline: "Chop chop, it's on the way."
- Mascot: **Kotti**, a chef with a pair of spatulas

## Required on the page

- [ ] Startup name
- [ ] Tagline
- [ ] A call-to-action button
- [ ] A mascot that speaks at least once (e.g. a speech bubble)
- [ ] Three features or benefits
- [ ] One interactive element that actually works
- [ ] Pricing in LKR, at least 2 tiers
- [ ] A "How we built this" section: the AI agent used and the top 2–3 prompts
- [ ] Footer: "Thisen Senvidu Senarathna" and the text "Built in 15 mins with AI"
  (the label is required; the real build time may be longer)

## Delivery

- Live on a public URL (Vercel)
- Works and looks right on a phone (responsive, test at ~375px wide)

## Tech stack

- Next.js (App Router, TypeScript) + Tailwind CSS
- Hosting: Vercel
- Backend/data: Supabase

## Design decisions

- Theme: night street-food. Dark charcoal background, chilli-red and turmeric-yellow accents.
- Mascot: hand-coded SVG of Kotti. Greets on load; each tap shows a new line.
- Pricing (LKR, 3 tiers):
  - Snack Run: free plan, LKR 249 delivery per order
  - Kottu Club: LKR 1,490/month, free delivery + 10% off
  - Family Feast: LKR 3,990/month, free delivery, 4 members, 15% off

## Page layout (top to bottom)

1. Header: logo + "Join waitlist" button
2. Hero: name, tagline, CTA button, Kotti with speech bubble
3. Three features
4. Pricing (3 tiers)
5. Waitlist form + live "X people joined" count
6. How we built this: AI agent + top 2–3 prompts
7. Footer: "Thisen Senvidu Senarathna" · "Built in 15 mins with AI"

## Interactive element

Waitlist signup: an email form that saves to a Supabase table and shows a live
"X people joined" count.

## Connectors

- Vercel: connected and verified (team `senarathnathisen-1656`, Hobby plan). Project `kottu-express`,
  linked to the GitHub repo; every push to `main` deploys. Public URL: https://kottu-express.vercel.app
  (the `-senarathnathisen-1656` aliases are behind Vercel login protection; share the URL above).
- Supabase: connected and verified. Org "Kottu Espress", project "Kottu Express"
  (ref `sfiyeohfsbjqprxdcaym`, region ap-northeast-1). Schema in `supabase/schema.sql`.
  Env vars: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (in `.env.local`, never committed).
- GitHub: repo https://github.com/Thisen438/Vibe-coding-lecture-assignment, branch `main`

## Working rules

- Build step by step; ask the user before each major decision.
- Ask before committing or pushing.
- No Claude co-author or attribution lines in commits or PRs.
- Never commit secrets (Supabase keys go in `.env.local` and Vercel env vars).
