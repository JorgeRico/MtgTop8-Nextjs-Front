<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Verify before handing off

- `npx tsc --noEmit --pretty false` — there is no `typecheck` script; this is the real typecheck.
- `pnpm build` — Next.js 16 + Turbopack, finishes in seconds. Run it after source changes.
- `pnpm lint` is unusable: ESLint 10 + `@typescript-eslint` 8 crash on TypeScript 7 (`Cannot read properties of undefined (reading 'Cjs')`), and `prettier src --check` fails on ~162 pre-existing files. Don't reformat the repo to "fix" it. `pnpm test` is a placeholder (`echo 'No tests yet'`).

## Local setup / services

- `pnpm dev` serves http://localhost:3000 and needs `.env` copied from `.env_example`.
- Local data requires the API at `NEXT_PUBLIC_API_URL` (default `http://localhost:8000/`); every endpoint is assembled in `src/endpoints/index.tsx`, so without it pages render but requests fail.
- Turbopack dev can serve stale compiled chunks after edits: if browser JS doesn't contain new source code, restart `pnpm dev` before debugging the source. A second dev server for this same directory exits instead of staying on port 3001.

## Conventions that differ from defaults

- No `[locale]` route segment: locale comes from the `locale` cookie (`src/i18n/request.ts`, default `en`). URLs are `/leagues/25`, not `/en/leagues/25`. Add new UI strings to all three catalogs: `messages/en.json`, `messages/es.json`, `messages/cat.json`.
- Tailwind 4 is CSS-first: theme tokens and custom utilities live in `src/app/globals.css` (`@theme`, `@theme inline`, `:root`). `tailwind.config.js` is stale/unreferenced (no `@config`) — don't add colors there. `vite.config.ts` is leftover; there are no Vite scripts.
- Initial-load skeletons use the global `blink blured` classes from `src/app/styles/animations.css`; reuse them instead of adding another spinner style.
- `src/app` pages are server components that fetch with React `cache` and pass data to `'use client'` components under `src/components/Pages/`; follow-up client fetches go through `getAxiosEndpoint` in `src/hooks/useApi.tsx`. Path alias `@/*` maps to `src/*`.
