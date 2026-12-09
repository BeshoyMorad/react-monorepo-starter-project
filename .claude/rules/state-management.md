---
paths:
  - "apps/*/src/stores/**"
  - "apps/*/src/**/stores/**"
  - "packages/core/src/hooks/**"
---

# State management

- **Zustand** holds client, session and UI state only:
  - Auth in the app's `src/stores/auth.ts`: tokens and the user, persisted with the `persist` middleware. Read it in components with a selector (`useAuthStore((s) => s.user)`) and outside React (interceptors, guards) with `useAuthStore.getState()`.
  - Module or domain UI state in `modules/<feature>/stores/` or `domains/<domain>/stores/`.
- **TanStack Query** owns all API-backed state: lists, details, mutations, infinite queries. Caching, refetch and staleness belong there.
- Do not copy API entity data into Zustand. Read it through a query in a hook.
- Keep storage keys as constants, as `auth.ts` does.
- Logout goes through `useAuthStore.getState().clearAuth()`, which clears the query cache. Keep that path intact.
- Local component state uses `useState` and `useReducer`; derive values while rendering instead of copying them into state.
- Website: no global client store; server data is prefetched and hydrated, the session is a cookie.
