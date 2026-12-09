---
paths:
  - "apps/*/src/**/services/**/*.ts"
  - "apps/*/src/**/hooks/**/*.ts"
  - "apps/*/src/lib/**/*.ts"
  - "apps/*/src/**/*.tsx"
  - "apps/*/src/**/*.keys.ts"
  - "packages/core/src/lib/**/*.ts"
---

# Data fetching (TanStack Query)

Routes, errors and the query client are in `shared/api.md`, tables in `shared/tables.md`. In an app:

- All HTTP goes through the app's `api` (`apps/<app>/src/lib/api/client.ts`: `createApiClient` + `setApiClient`; the website has `src/lib/api.ts`). Interceptors (auth header, device id, 401/403/500, refresh) are the app's, in `lib/api/interceptors.ts`. Do not create another Axios instance.
- Every URL is named in the app's `lib/api/endpoints.ts` with `createRoutes` and built with `apiRoute('name', params)` (or `apiEndpoint` for `{ url, method }`). Add the route there first. No hardcoded `/api/...` strings.
- Type responses with `packages/core/src/types/api.ts` (see `api-contract.md`).
- Services are small `async` functions in `modules/<feature>/services/index.ts` (domain-driven: `domains/<domain>/services` or `api/`) returning typed payloads. `queryFn` and mapping belong in services or hooks, not components.
- Query keys use `@lukemorales/query-key-factory`. Each module owns `<module>.keys.ts` (`createQueryKeys('users', {...})`); the app's `lib/queryKeys.ts` merges them into `queryKeys` (domain-driven: a domain keeps its own keys and uses them directly, so domains stay isolated). Never inline `queryKey: ['users', id]`.
  - Static key: `list: null` -> `queryKeys.users.list.queryKey`. With params: `details: (id: string) => [id]` -> `queryKeys.users.details(id).queryKey`. Whole module: `queryKeys.users._def`. Keys only; no factory `queryFn`.
- After a mutation, invalidate through `useQueryClient()` with the registry. Do not mirror server data in Zustand.
- Table backend: `configureTable({ fetcher })` at startup, with `fetchTableData` from `@workspace/core/lib`.
- Website: the server component prefetches with `getQueryClient()` and passes `dehydrate(queryClient)` through `HydrationBoundary`; the client reads it with `useQuery` and the same query options (`apps/website/src/lib/userQuery.ts`).
