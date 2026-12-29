# Forex Signal

Watches FX rates and sends a Telegram alert when a target rate or a sharp move
is hit. Next.js dashboard on top of a scheduled data-collection script.

Tech: Next.js 16 (App Router) + React 19, `lightweight-charts` for the chart,
TypeScript scripts run via `ts-node`. Data source: 한국수출입은행 (Korea Eximbank)
exchange rate API.

## Commands

- `npm run dev` — local dashboard
- `npm run build` / `npm run start` — production build/serve
- `npm run lint`
- `npm run data:update` — runs `scripts/collect-data.ts`, fetches current rates
- `npm run notify` — runs `scripts/notify-telegram.ts`, sends a Telegram report

## Key files

- `scripts/collect-data.ts` — Eximbank API calls, rate collection
- `scripts/notify-telegram.ts` — Telegram alert/report sending
- `src/app/page.tsx` — dashboard UI and `lightweight-charts` config (colors/fonts
  live here)

## Gotchas

- Eximbank API has a daily/hourly rate limit — the scheduler is intentionally set
  to call it once per hour (at :45) rather than on every page load. Don't add
  ad-hoc calls without checking the scheduler config in `c:/github/scheduler`.
- Eximbank mostly only returns data during Korean banking hours on weekdays;
  zero/empty responses at night or on weekends are expected, not a bug.
- Deployed via GitHub Pages from `docs/`; if pages stop updating, check the
  scheduler's `GITHUB_TOKEN` permissions for the push step.
- `next dev` auto-manages a `<!-- BEGIN:nextjs-agent-rules -->` block at the
  bottom of CLAUDE.md/AGENTS.md — don't hand-edit it, it gets regenerated.
