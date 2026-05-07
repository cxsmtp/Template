# ARCHITECT_OS — Personal Portal

A cyberpunk/tech-styled personal portal built with Next.js 15 (App Router) and
Tailwind CSS. Inspired by the multi-window operator-console aesthetic in the
template screenshots.

## Pages

- `/` — **HOME / ARCHITECT_OS** — hero, stats, latest thinking, terminal block
- `/projects` — **PROJECTS / PORTFOLIO_V1** — featured project + grid
- `/logs` — **LOGS / ANALYTICAL_FEED** — analytical feed entries
- `/about` — operator profile
- `/contact` — secure contact channel

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Customize

- Replace copy in `app/*/page.tsx`
- Tweak palette in `tailwind.config.ts` (`accent`, `bg`, `line`, `ink`)
- Decorative SVG art lives in `components/HeroVisual.tsx` and `components/ProjectArt.tsx`
