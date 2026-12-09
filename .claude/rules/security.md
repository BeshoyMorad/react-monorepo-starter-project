---
paths:
  - "apps/*/src/**/*.tsx"
  - "apps/*/src/**/*.ts"
---

# Security

The general rules are in `shared/security.md`. In an app:

- SPA apps: tokens and user data live only in the app's `src/stores/auth.ts`. Website: auth values are cookies read on the server (`src/lib/session.ts`); never `localStorage`, the server cannot read it.
- New `VITE_*` variables go in the app's `src/config/env.ts` and `.env.example` (website: `NEXT_PUBLIC_*` in `src/config/env.ts`); never a secret. Everything `VITE_*` and `NEXT_PUBLIC_*` ships to the browser.
- After login, `handleRedirect` (`@/router/redirect`) returns to the URL the auth guard saved in session storage; it never reads one from the address bar. Validate any redirect taken from a query string as an internal path.
- Build URLs through `apiRoute()` with params, never by concatenating user input.
- Do not read a server-only value (cookies, secrets) in a client component.
