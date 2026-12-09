---
paths:
  - "packages/core/src/types/**"
  - "apps/*/src/**/services/**/*.ts"
  - "apps/*/src/**/hooks/**/*.ts"
  - "**/*.tsx"
  - "**/tests/**"
---

# API contract

- The backend envelope is described once, in `packages/core/src/types/api.ts`: `ApiResponse<T>`, `ApiErrorResponse`, `Meta`, `CursorMeta`, `OffsetPaginatedResponse<T>`, `CursorPaginatedResponse<T>`. Import them: `import type { ApiResponse } from '@workspace/core/types/api'`.
- Type every request with them: `api.get<ApiResponse<User>>(...)`, `api.get<OffsetPaginatedResponse<User>>(...)`. Services return the unwrapped payload; components never read `response.data.data`.
- Never redeclare the envelope or pagination shapes locally (`interface UserResponse { data: ...; message: string }`, a custom `PaginationMeta`, inline `{ data: T[]; meta: {...} }`).
- Lists are the one exception, solved once: `useDataTable` and `useDataInfiniteScroll` read responses only through the table contract (`createContract` in `packages/core/src/lib/table/contract.ts`). Its defaults read `{ data, meta }`; another backend passes `createContract({ request, response })` to `configureTable` in the app's startup file, mapping only the pagination facts it sends. `Table` receives the complete `pagination` from the hook and never reads a response.
- Never build an adapter layer to reshape a backend response into the contract (`mapMeta`, `normalizePagination`, a `transformResponse` that renames fields). Different backends have different contracts, and this is solved once per project:
  1. Edit the interfaces in `packages/core/src/types/api.ts` to match the real backend.
  2. Run `pnpm type-check` and fix every error it reports in every app (`useDataTable`, `useDataInfiniteScroll`, table components, services, MSW mocks, tests, `modules/doc` examples).
  3. Do not make fields optional just to silence errors.
- Do not cast API data to contract types (`as Meta`, `as ApiResponse<T>`, `as unknown as`). Type the request, or narrow with `in` / a type guard.
- Errors are typed `ApiErrorResponse` and read only through `@workspace/core/utils/apiError`. Never read `error.response.data.message` directly.
