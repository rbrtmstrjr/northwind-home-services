# Northwind Home Services — Website

A bold, modern, **dark** marketing site for a premium home-services company
(HVAC · Plumbing · Electrical, Greater Portland OR). Built as a real, production-style
project and the front-end for two AI automations (live chatbot + lead pipeline).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Framer Motion · Lucide.

## Design

- **Bold modern dark** — charcoal base, **electric-blue** primary (cooling) + **amber**
  accent (heating): a hot/cold nod to HVAC.
- Type: **Space Grotesk** (display) + **DM Sans** (body).
- Bento service grid, sticky glass header, scroll-reveal motion (respects
  `prefers-reduced-motion`), accessible (skip-link, focus states, labelled controls).
- Imagery: Unsplash (Unsplash License — free for commercial use, no attribution).

## Pages

`/` home · `/services` + `/services/{hvac,plumbing,electrical}` · `/about` ·
`/care-club` · `/contact` (quote form).

## Integrations

- **AI chatbot** (live): the floating widget posts to `/api/chat`, which proxies to the
  Northwind n8n RAG workflow — so the n8n URL stays server-side. Working out of the box.
- **Lead capture**: the quote form posts to `/api/lead` (validation + honeypot). Set
  `N8N_LEAD_WEBHOOK_URL` to forward leads into the lead-capture workflow (portfolio
  build #2). Until then it accepts submissions so the form works end-to-end.

See `.env.example` for configuration.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Deploy (GitHub + Vercel)

1. Create a new GitHub repo and push this project.
2. In Vercel, **Add New → Project** and import the repo (framework auto-detected as Next.js).
3. Add env vars from `.env.example` under **Settings → Environment Variables**.
4. Deploy. Vercel auto-builds and gives you a live URL.
