# Review rules (used by Claude Code Review on PRs)

Only report issues in changed lines. Severity: blocker > major > nit. Skip style nits that lint or Prettier already catch. Stack: Turborepo monorepo (Vite SPAs, a Next.js website, `@workspace` packages).

## Blockers
- Relative import across `apps/*` or `packages/*` (`../../other-app/...`) instead of a `@workspace/*` package
- `packages/core`, `packages/ui` or `packages/locales` importing an app alias (`@/`), app code, a router or an i18n instance; `core` importing `@workspace/ui`
- Browser globals (`window`/`document`/`localStorage`/`navigator`) at module scope in `packages/*` or in `apps/website`
- Cross-domain import inside `apps/domain-driven` (`domains/a` -> `domains/b`)
- Auth tokens stored outside the app's `stores/auth.ts` (SPA apps) or the session cookie (website)
- A page guard that only runs in a client component (the website guards on the server)
- `"sideEffects"` changed in `packages/core` (must stay `false`) or `packages/ui` (must keep `**/*.css`)

## Major
- New component/hook/util duplicating an existing primitive (`@workspace/ui`, `@workspace/core`)
- Inline `queryKey` arrays, hardcoded API URLs, manual toasts in `try/catch`, a second HTTP client
- Server data copied into Zustand instead of read through TanStack Query
- Manual pagination / scroll logic instead of `useDataTable` / `useDataInfiniteScroll` / `useVirtualScroll`
- Physical Tailwind direction classes (breaks Arabic RTL)
- Hard-coded UI string, or a key added to only one of `en` / `ar`, or an `ar` value left in English
- `any`, `as any`, or `@ts-ignore` without a comment explaining why
- New logic (hook, service, schema, util) with no spec
- Raw `<input>`, `<select>`, custom modal, or table instead of the shared primitives
- Raw hex color or arbitrary color value instead of a design token; new semantic token without `light-dark()`
- Route added without `handle.title`, a lazy import, or the auth guard where the neighbouring routes have one
- Code copied into a second app instead of moved to the right `@workspace/*` package, or a package change that silently alters every app without checking them
- New workspace dependency missing from the package's own `package.json` (relying on hoisting), or a version that differs from the other packages
- A namespace key that repeats a shared `common` key; a shared message added to one of `en`/`ar` only
- Website: a page without `setRequestLocale`, `next/navigation` instead of `@/i18n/navigation`, a server component importing the workspace UI without the `src/components/ui.tsx` boundary, a request waterfall instead of prefetch + hydrate

## Nit
- Missing `data-test-id` (value from `TEST_IDS`) on interactive elements; `data-test=` is the wrong attribute
- Inline date/currency/status formatting instead of `@workspace/core/utils/format`
- Parent-relative import (`../x`) instead of the alias
- Component over 300 lines or function over ~50 lines that should be split
- `console.log` left in

## Skip
- Pre-existing problems in lines the PR did not touch.
- Demo and showcase code under `apps/*/src/modules/doc/`, and the website's example pages unless the PR changes how they are meant to be used.
- Generated files (`*.generated.ts`, `next-env.d.ts`) and lockfiles.
