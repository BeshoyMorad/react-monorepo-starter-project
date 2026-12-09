---
paths:
  - "apps/*/src/router/**"
  - "apps/*/src/modules/**/*.routes.tsx"
  - "apps/domain-driven/src/domains/**/*.routes.tsx"
  - "apps/website/src/app/**"
  - "apps/website/src/proxy.ts"
---

# Routing

- **SPA apps (react-router).** Paths are URL strings kept in `paths` in `@/router/paths`. Navigate with them (`navigate(paths.x)`, `<Link to={paths.x}>`), never with a literal. A path with a param is built with `generatePath(paths.x.detail, { id })`.
- Each module (domain) exports `<feature>.routes.tsx` with `RouteObject[]`; they are registered in `src/router/appRoutes.ts` (base-template, inside `AppLayout`) or in `domainRoutes` in `src/router/index.tsx` (domain-driven).
- Lazy-load every page: `lazy: page(() => import('./pages/Login'))`; the page is a default export. Set `handle.title` on every route.
- Guards are route loaders, called through an arrow function so they are read when a navigation runs, not while the module loads (see `router/importOrder.spec.ts`): `loader: (args) => authGuard(args)`, domain-driven `authGuard(args, 'admin')`, auth screens `guestGuard`.
- Error routes are `paths.errors.*`. The Axios interceptors redirect to them on 403 and 500, so keep those paths. The no-internet page stays in the main bundle.
- **Website (Next.js App Router).** Pages are `src/app/[locale]/<route>/page.tsx`; each calls `setRequestLocale(locale)`. The rendering mode is set on the page: `dynamic = 'force-dynamic'` (SSR), `dynamic = 'force-static'` (SSG), `revalidate = 60` (ISR). `src/proxy.ts` is the next-intl locale proxy. Guards run on the server (`redirect` from `@/i18n/navigation`).
