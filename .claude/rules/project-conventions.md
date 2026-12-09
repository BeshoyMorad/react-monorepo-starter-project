# Project conventions

- TypeScript everywhere. Components are function components in `.tsx`; hooks are `.ts` and start with `use`.
- Inside an app, import with the `@/` alias (`@/*` -> that app's `src/*`). Share code across apps only through `@workspace/core`, `@workspace/ui` and `@workspace/locales`. Never use relative imports across `apps/*` or `packages/*`.
- Prefer named exports. Use `index.ts` barrels for a folder's public API.
- Merge classes with `cn()` from `@workspace/core/utils`.
- Formatting follows `.prettierrc`: single quotes, semicolons, 2-space indent, `printWidth` 100, `trailingComma: es5`. Tailwind class order is handled by `prettier-plugin-tailwindcss`.
- Tests are Vitest, with `*.spec.ts` / `*.spec.tsx` next to the code under test. Run one file with `pnpm --filter @workspace/<package-or-app> test:unit --run <file>`.
- Lint with `pnpm lint` (Turborepo) or `pnpm exec eslint <files>`, typecheck with `pnpm type-check` or `pnpm --filter @workspace/<name> type-check`.
