---
paths:
  - "packages/core/src/utils/permissions.ts"
  - "apps/*/src/router/guards/**"
  - "apps/website/src/lib/session.ts"
  - "apps/website/src/lib/permissions.ts"
  - "apps/*/src/**/*.tsx"
---

# Permissions

`can()` is in `shared/permissions.md`. In an app:

- The granted list is `auth.user?.permissions` from the app's `src/stores/auth.ts`. In the website it is read on the server by `getSession()` (`src/lib/session.ts`) from cookies and passed to client components as props.
- Protect routes with a guard that calls `can`: a route `loader` in the SPA apps (`router/guards/`, like `authGuard`), a server-side `redirect` in a Next.js page. A client-only check is not a guard.
- `domain-driven` also scopes routes by domain: `authGuard(args, 'admin')` sends a user whose `domains` list lacks it to access-denied.
