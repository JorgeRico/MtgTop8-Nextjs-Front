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

Run these after any source change:

- `pnpm test` — Vitest suite (`vitest run`); ~1s, needs no API or `.env`.
- `npx tsc --noEmit --pretty false` — there is no `typecheck` script; this is the real typecheck.
- `pnpm build` — Next.js 16 + Turbopack; also runs TypeScript checking.

`pnpm lint` is unusable: `eslint src` crashes immediately on ESLint 10.17.0 + `@typescript-eslint` 8.56.1 with TypeScript 7 (`TypeError: Cannot read properties of undefined (reading 'Cjs')`), and `prettier src --check` fails on ~162 pre-existing files. Do not reformat the repo or upgrade dependencies to "fix" this.

## Local setup and services

- `pnpm dev` serves http://localhost:3000 and needs `.env` copied from `.env_example`.
- Local data requires the API at `NEXT_PUBLIC_API_URL` (default `http://localhost:8000/`); every endpoint is assembled in `src/endpoints/index.tsx`, so without it pages render but requests fail.
- Turbopack dev can serve stale compiled chunks after edits: if browser JS doesn't contain new source code, restart `pnpm dev` before debugging the source. A second dev server for this same directory exits instead of staying on port 3001.
- `next.config.ts` wraps the config in `createNextIntlPlugin()` with `turbopack.root = process.cwd()` and `devIndicators: false`. `postcss.config.js` is active (`@tailwindcss/postcss`).

## Architecture and file layout

- Path alias `@/*` maps to `src/*` (`tsconfig.json`); `strict` and `strictNullChecks` are on, `noImplicitAny` is off.
- `src/app/` holds App Router pages, layout, metadata helpers, `manifest.ts`, `robots.ts`, `sitemap.ts`, and `api/og/route.tsx`. All files here are server components — no `'use client'` in `src/app/`.
- `src/app/layout.tsx` wraps the tree in `NextIntlClientProvider` and renders `Header`, `<main>`, and `Footer`. Pages call `generateMetadata` through `getPageMetadata` or `getEntityMetadata` from `src/components/Seo`.
- `src/app/leagues/[id]/page.tsx` and `src/app/tournaments/[id]/page.tsx` wrap their initial fetches in React `cache` so `generateMetadata` and the page share one request, then pass the data to client components under `src/components/Pages/`.
- `src/components/Pages/<Page>/` holds `'use client'` page views and their subcomponents (Home, League, Tournament, Stats, Contact, Decklist). Shared UI lives in `src/components/Layout/`, form fields in `src/components/Forms/`, SVG icons in `src/components/Icons/` (typed by `src/components/Icons/types.ts`), and SEO helpers in `src/components/Seo/`.
- `src/hooks/` holds client hooks. `src/hooks/useApi.tsx` exports `getAxiosEndpoint`, `getCachedAxiosEndpoint` (in-memory promise cache keyed by URL, evicted on failure), `replaceUrlIdParam`, and `addUrlPaginationParams`.
- `src/endpoints/index.tsx` is the single source of API and HTTP route URLs: use `endpoints.*` with `replaceUrlIdParam(endpoint, id)` for `{id}` placeholders and `addUrlPaginationParams` for `limit`/`page`.
- `src/types/schemas/` defines API/data types; `src/interfaces/` (and `src/interfaces/utils/`) defines component prop types; `src/fakeData/` provides placeholder items for loading skeletons.
- Stale/unreferenced files: `tailwind.config.js`, `vite.config.ts`, `src/app/styles/fonts.css`, and `src/app/styles/components.css`. Vitest uses `vitest.config.mts`, not `vite.config.ts`.

## Routing and internationalization

- No `[locale]` route segment: locale comes from the `locale` cookie (`src/i18n/request.ts`, default `en`, set by a server action in `src/components/Language/Language.tsx` and refreshed via `router.refresh()`). URLs are `/leagues/25`, `/tournaments/101`, `/contact`, `/decklist` — never `/en/leagues/25`.
- Legacy `params` types in `src/app` still declare `locale`; do not add a `[locale]` segment to match them.
- Locale codes are `en`, `es`, `cat` (`src/types/constants/server/languages.tsx`). Add every new UI string to all three catalogs: `messages/en.json`, `messages/es.json`, `messages/cat.json`.
- Use `useTranslations(namespace)` in client components and `getTranslations` in server components and `generateMetadata`.

## Styling and design tokens

- Tailwind 4 is CSS-first: theme tokens, colors, typography, custom variants, and `@utility` helpers live in `src/app/globals.css` (`@theme`, `:root`, `@theme inline`), with `animations.css` imported there and `social.css` imported by Social components. `tailwind.config.js` is stale/unreferenced (no `@config`) — don't add colors there.
- Spacing tokens in `@theme inline` are deliberately namespaced (`--spacing-space-*`, `--spacing-margin-*`, `--spacing-gutter-*`) so bare `--spacing-<name>` entries don't collide with Tailwind's sizing namespace and hijack `max-w-*` utilities. Follow that naming when adding spacing tokens.
- Initial-load skeletons use the global `blink blured` classes from `src/app/styles/animations.css` with `aria-busy="true"`; reuse them instead of adding another spinner style.
- Prettier options in `package.json` are `singleQuote: true`, `bracketSpacing: false`, `trailingComma: "none"`; follow them in new code without reformatting existing files. `eslint.config.mjs` enables `unused-imports/no-unused-imports` (error) and `unused-imports/no-unused-vars` (warn, `_`-prefixed names ignored).

## Testing

- Stack: Vitest 5 + Testing Library (`@testing-library/react`, `@testing-library/jest-dom`) in jsdom. Scripts: `pnpm test` (`vitest run`), `pnpm test:watch` (`vitest`), or `pnpm test <path>` for one file.
- Config: `vitest.config.mts` (React plugin, `resolve.tsconfigPaths`, `setupFiles: ['./vitest.setup.ts']`, `css: false`).
- Tests live in `__tests__/`, with page tests in `__tests__/pages/*.test.tsx`, fixtures in `__tests__/fixtures.ts`, and shared mocks in `__tests__/mocks/`.
- Render components with `renderWithIntl` from `__tests__/test-utils.tsx` (`NextIntlClientProvider` with `messages/en.json`, locale `en`, timeZone `UTC`) and assert real translated strings.
- `next/navigation` is mocked globally in `__tests__/mocks/next-navigation.ts`, imported by `vitest.setup.ts`. Use `navigationMocks` (push, replace, params, pathname) instead of adding a local `vi.mock('next/navigation')`; setup resets it after each test.
- Mock API calls via `vi.mock('@/hooks/useApi', async (importOriginal) => ...)` using `vi.hoisted` for shared mock functions; never hit the live backend. `vitest.setup.ts` also sets a `NEXT_PUBLIC_API_URL` fallback, registers jest-dom matchers, cleans up after each test, restores mocks, and stubs `Element.prototype.scrollIntoView` (missing in jsdom).
