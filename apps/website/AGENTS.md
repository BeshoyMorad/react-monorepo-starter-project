# apps/website (Next.js 16 App Router, SSR)

- Server components by default. Add `'use client'` only to a file that uses state, effects or browser APIs. The workspace UI is client code, so server components import it from `src/components/ui.tsx`, the one `'use client'` re-export boundary.
- Nothing from `@workspace/*` or this app touches `window`, `document` or `localStorage` at module scope: the server runs those modules too.
- Pages live in `src/app/[locale]/`. Every page calls `setRequestLocale(locale)` first. Rendering mode is set on the page: `dynamic = 'force-dynamic'` (SSR), `dynamic = 'force-static'` (SSG), `revalidate = 60` (ISR).
- Locales: `src/messages/{en,ar}/<namespace>.json`, merged with the shared `packages/locales` messages in `src/i18n/messages.ts` (add a namespace there and to the `Messages` type). Use `Link`, `redirect`, `usePathname` from `@/i18n/navigation`, never from `next/navigation`.
- Auth values are cookies (`src/lib/session.ts`), not localStorage: the server reads them to guard a page before it renders. Guard on the server (`redirect`), never only in a client component.
- Server data for a client component: prefetch in the server component with `getQueryClient()`, pass `dehydrate(queryClient)` through `HydrationBoundary`, read it with `useQuery` and the same query options (see `lib/userQuery.ts` and the dashboard).
- Import shared code through `@workspace/*`, never through a relative path into another app.
- No unit-test script. Check with `pnpm --filter @workspace/website type-check` and `build`.
