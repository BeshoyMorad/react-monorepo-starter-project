---
name: add-endpoint
description: Add a new API call end to end (endpoint route, query key, service, hook, typed response). Use when a feature needs a new backend call, list, detail, or mutation.
---

# Add an API call

Follow the existing pattern of a nearby module in the same app. Do not create a second HTTP client, inline query keys, or hardcoded URLs. The steps use `apps/base-template` paths; in `apps/domain-driven` read `modules/<feature>` as `domains/<domain>`, and in `apps/website` the call goes in a query-options file next to `src/lib/userQuery.ts`.

1. **Route.** Add a named route to `createRoutes({ ... })` in `apps/<app>/src/lib/api/endpoints.ts`, with its `uri` (`{id}` placeholders) and `method`. Call it only through `apiRoute('name', params)`, or spread `apiEndpoint('name', params)` into `api.request`.
2. **Query key.** Add the key to the module's `<feature>.keys.ts` (`createQueryKeys('<feature>', { list: null, details: (id: string) => [id] })`). If the module is new, create that file and register it in `mergeQueryKeys(...)` in the app's `src/lib/queryKeys.ts` (a domain-driven domain keeps its keys to itself). Use it as `queryKeys.<feature>.list.queryKey` / `queryKeys.<feature>.details(id).queryKey`.
3. **Types.** Add request and response payload types in the module's `types.ts` (`interface`). Type the call with the contract from `@workspace/core/types/api` (`ApiResponse<T>`, `OffsetPaginatedResponse<T>`); never redeclare the envelope. If the backend envelope differs, edit `packages/core/src/types/api.ts` and fix type-check in every app (`.claude/rules/api-contract.md`). File uploads follow `.claude/rules/uploads.md`.
4. **Service.** Add a small `async` function in `services/index.ts`. It uses the app's `api` from `@/lib/api/client` and returns a typed payload. No toasts, no `try/catch`: the client and the query client handle errors.
5. **Hook.** Wrap it in `hooks/` with `useQuery`, `useMutation`, or `useInfiniteQuery`.
   - Lists and tables: use `useDataTable` or `useDataInfiniteScroll` from `@workspace/core/hooks` instead of writing pagination.
   - Mutations: invalidate with `queryClient.invalidateQueries({ queryKey: queryKeys.<feature>._def })` and show success with the toast helper. Map field errors with `applyApiErrorToForm`.
6. **Test.** Add a spec next to the hook or service using the MSW `server` from the app's `tests/setup.ts` (`tests/hookHarness.ts` for data hooks).
7. **Website only.** Prefetch in the server component (`getQueryClient()` + `HydrationBoundary`) and read with `useQuery` and the same query options in a client component.

Finish with the `verify` skill.
