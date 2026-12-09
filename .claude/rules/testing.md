---
paths:
  - "**/*.spec.ts"
  - "**/*.spec.tsx"
  - "**/tests/**"
  - "**/vitest.config.ts"
---

# Testing (Vitest)

- Unit tests are Vitest with jsdom and Testing Library, in `packages/core`, `packages/ui`, `apps/base-template` and `apps/domain-driven`. Name them `*.spec.ts` / `*.spec.tsx`, next to the code under test. `apps/website` has no unit tests: it is checked by `type-check` and `build`.
- Each package and app has `tests/setup.ts` (the MSW `server`, jsdom shims, `configureTable`) and `tests/render.tsx` (`renderWithProviders`, `renderHookWithProviders`). `hookHarness.ts` helps with data hooks. The app Vitest configs set `VITE_API_BASE_URL`, so the specs need no `.env`.
- Find elements by test id: `screen.getByTestId(TEST_IDS.<group>.<key>)` (Testing Library is set to the `data-test-id` attribute). Prefer roles and labels for everything else. Do not select by class.
- Mock HTTP with MSW handlers on the shared `server` (`server.use(http.get(...))`). Do not stub the API client.
- A spec that mocks `sonner` and reads the toast must `import '@workspace/ui/ui/sonner'` after the mock, so the toast card registers.
- Run one file: `pnpm --filter @workspace/<name> test:unit --run <file>`. Plain `vitest` starts watch mode, so always pass `--run`.
- Test behavior (what the user sees and does, callbacks, loading/empty/error states). No whole-component snapshots.
- Specs worth copying: `apps/base-template/src/modules/auth/pages/Login.spec.tsx`, `packages/core/src/hooks/useDataTable.spec.ts`, `apps/domain-driven/src/router/guards/authGuard.spec.ts`.
