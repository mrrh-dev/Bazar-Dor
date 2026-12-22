# AGENTS.md

## Project

Single Next.js 16 App Router app (no monorepo): daily Bangla market prices, React 19, Tailwind v4 + HeroUI v3, BetterAuth + MongoDB Atlas, deployed on Vercel. Package manager is npm (`package-lock.json`).

## Commands

- `npm run dev` / `npm run build` / `npm start`
- `npm run lint` — ESLint only, no `--fix` flag in the script.
- `npx tsc --noEmit` — typecheck. On a clean checkout it fails with `Cannot find name 'LayoutProps'` until `next build`/`next dev` generates `.next/types`; run the build first.
- No tests, test runner, formatter, pre-commit hook, or CI exist. Do not invent one.
- If `next build` compiles and prerenders fully but then stops with `SecurityFatalError`, that is a Next.js version advisory, not a code error. Run the printed `next upgrade --agent=security` command.

## Routing and data

- Product detail route is `/productdetails/[id]`; category route is `/productbycategory/[slug]`. The README's `/product/[slug]` is stale — trust the code.
- All price data is fetched directly from `https://openapi.programming-hero.com/api/bazardor`: `/products`, `/products/{id}`, `/products?category={id}`, `/categories`. There is no shared fetcher, API layer, or product database; each server component calls `fetch` itself.
- `proxy.ts` is Next 16's replacement for `middleware.ts`. It only guards `/productdetails/:path*` and `/profile` and redirects unauthenticated users to `/sign-in`; it does not preserve a return URL or show a toast, despite the README.
- Route params are Promises in this Next version: type them as `params: Promise<{ id: string }>` and `await params` (see `app/productdetails/[id]/page.tsx`).

## Conventions and gotchas

- Components live in `app/component/` (singular), not `components/`. `@/*` maps to the repo root.
- UI copy is Bengali and prices use Bangla numerals via `Intl.NumberFormat('bn-BD')`. Keep new user-facing text in Bengali.
- Product/auth types are redeclared inline in each file. `app/Types/producttype` is unused and lacks a `.ts` extension, so it is not compiled.
- API `image` fields are emoji strings, not URLs, and are rendered as text; do not reach for `next/image` for product art.
- BetterAuth wiring: server config in `lib/auth.ts`, client helpers in `lib/auth-client.ts`, catch-all handler at `app/api/auth/[...all]/route.ts`. Auth pages sit in the `(auth)` route group (no URL segment).
- Required env: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL`, `BETTER_AUTH_DB_URL`, `BETTER_AUTH_GOOGLE_CLIENT_ID/SECRET`, `BETTER_AUTH_GITHUB_CLIENT_ID/SECRET`. `.env` is gitignored; never commit it. The current `.env` points `BETTER_AUTH_URL`/`NEXT_PUBLIC_APP_URL` at the production Vercel URL, so social sign-in redirects to production unless you change them to match your local origin.
- Tailwind v4 is wired through Turbopack's CSS loader in `next.config.ts`; `app/globals.css` only imports `tailwindcss` and `@heroui/styles`. React Compiler is enabled.
