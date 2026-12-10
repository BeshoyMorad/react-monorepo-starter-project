# Project instructions

<!-- Shared by Codex, Gemini CLI, Cursor, and Claude Code (CLAUDE.md imports this file). Keep it tool-neutral and under 200 lines. -->

## Stack

pnpm workspace + Turborepo. Apps: `base-template` (React 19 SPA, Vite, `src/modules/`), `domain-driven` (React 19 SPA, Vite, `src/domains/`), `website` (Next.js 16 App Router, SSR/SSG/ISR, next-intl). Packages: `@workspace/core` (SSR-safe logic: API client factory, hooks, query client, table and upload ports, yup rules, formatters, utils, types), `@workspace/ui` (components and design tokens), `@workspace/locales` (locale config and the shared messages), `@workspace/eslint-config`, `@workspace/tsconfig`. Tailwind v4 + Radix UI (`radix-ui`), Zustand, TanStack Query/Table, react-hook-form + Yup, react-router (SPAs), react-i18next (SPAs), Vitest + Testing Library + MSW.

## Commands

- Dev: `pnpm dev:base` · `pnpm dev:domain` · `pnpm dev:website` (build: `pnpm build:base|domain|website`)
- Typecheck all: `pnpm type-check` (Turbo) · Lint all: `pnpm lint` · Format: `pnpm format`
- Unit (one project, one file): `pnpm --filter @workspace/<name> test:unit --run <file>` where `<name>` is `base-template`, `domain-driven`, `core` or `ui`. `website` and `locales` have no unit tests.
- Typecheck one project: `pnpm --filter @workspace/<name> type-check` · New domain: `pnpm --filter @workspace/domain-driven create:domain <name>` · Locale types after a new namespace: `pnpm --filter @workspace/<app> locales:types` (base-template, domain-driven)
- Tenants: `pnpm tenant:add` / `pnpm tenant:remove`.
- `pnpm verify`: format check, lint, type-check, build, dependency audit and trivy scan, all read-only. `--fix` formats and fixes lint first, `--fast` skips build, audit and scan. Also `pnpm audit:deps`, `pnpm scan`.
- Verify a change with lint on the changed files, typecheck, and the relevant spec only. Never run the full suite unless asked. `pnpm test:unit` alone starts watch mode and hangs, so always pass `--run`.
- **Done means verified.** Before you report a task finished, run `pnpm verify` once and report each step's result (passed, failed, skipped). Fix failures your change caused; report pre-existing ones instead of fixing them. A skipped step (offline, no trivy) is not a pass: say so.

## Architecture

- **Know which app you are in.** `base-template` and `domain-driven` are Vite SPAs (client state persists through a Zustand `persist` store); `website` is Next.js (server components by default, auth values are cookies, no browser globals at module scope).
- **No relative imports across `apps/*` or `packages/*`.** Shared code goes through `@workspace/*` (`core`, `ui`, `locales`). App-only code stays in the app.
- **Packages stay SSR-safe and app-agnostic.** They never import an app (`@/`, stores, router, i18n instance) and `core` never imports `@workspace/ui`. They know no router and no i18n library: apps wire them. `packages/core` is `"sideEffects": false`; `packages/ui` declares `["**/*.css"]` so its styles survive tree-shaking.
- `apps/domain-driven` follows the domain layering: `app (router, layouts, stores) -> domains -> packages`; a domain never imports another domain (ESLint enforces it). Each domain owns its routes, keys, store, API and locale files.
- Move code into a package only when a second app needs it. When it moves, update every app that had a copy.
- The apps are independent deployables: each has its own API client, interceptors, endpoints, auth and `.env`.

## Golden rule: reuse before you write

Before creating any component, hook, or util, search for an existing one (`@workspace/ui` (`ui`, `form`, `data-table`), `@workspace/core` (`hooks`, `utils`, `lib`)). If one exists, use it. If you believe a new primitive is truly needed, say so and ask first.

## Where things live (don't search for these, use them)

- Shared logic (`packages/core/src/`): `lib/api/` (`createApiClient`, `setApiClient`, `fetchTableData`), `lib/queryClient.ts` (`createQueryClient`), `lib/table`, `lib/upload`, `lib/yup/`, `hooks/`, `utils/` (`apiError`, `toast`, `format`, `permissions`, `routeBuilder`, `formErrors`), `types/api.ts`, `constants/testIds.ts` (`TEST_IDS`, `data-test-id`)
- Shared UI: `packages/ui/src/` (`ui`, `form` (`Field.*`), `data-table`, `form-dialog`, `confirm-dialog`, `placeholders`), tokens in `packages/ui/src/css/` · alias `@workspace/ui/styles`
- Per-app API client and interceptors: `apps/<app>/src/lib/api/client.ts`, `interceptors.ts` · endpoints: `lib/api/endpoints.ts` (`apiRoute()`) · env: `src/config/env.ts` (website: `src/lib/api.ts`, `src/lib/endpoints.ts`)
- Per-app query keys: `<module>.keys.ts` (`createQueryKeys`) merged in `src/lib/queryKeys.ts` (`domain-driven`: a domain keeps its own keys)
- Per-app stores and router: `src/stores/auth.ts`, `src/router/` (`paths.ts`, `guards/`) · website: `src/lib/session.ts`, `src/proxy.ts`
- Translations: shared `common`/`errors`/`nav`/`yup` in `packages/locales/src/common/{en,ar}.json`; app namespaces in `apps/base-template/src/locales/{en,ar}/`, `apps/domain-driven/src/domains/<domain>/locales/{en,ar}.json`, `apps/website/src/messages/{en,ar}/`
- Test ids and `cn()`: `TEST_IDS` from `@workspace/core/constants/testIds`, `cn` from `@workspace/core/utils`. Run an app-scoped command with `pnpm --filter @workspace/<name> ...`

## Non-negotiables (details in `.claude/rules/`)

- **RTL-first.** Logical Tailwind classes only (`ms-* me-* ps-* pe-* start-* end-* text-start text-end`). Never `ml- mr- pl- pr- left- right- text-left text-right`.
- **No hard-coded UI strings.** Every label goes in `en` and `ar` JSON, used through `t()`.
- **Registries, not literals.** Query keys from `queryKeys`, URLs from `apiRoute()`, test ids from `TEST_IDS` (`data-test-id`), colors from the token file, route names from `paths`.
- **Server state in TanStack Query, client state in Zustand.** Never copy API data into a store. No manual `try/catch` toasts.
- **One API contract.** Response types come from `packages/core/src/types/api.ts`. A different backend means editing that file and fixing type-check in every app, never a mapping layer.
- **One upload pipeline.** Forms use `Field.ImageUpload` / `Field.FileUpload` + `useFormMedia`; only `useUploadImage` talks to the backend for uploads.
- **Accessible and safe by default.** Native elements, labels and alt text, visible focus, loading/empty/error states, no `dangerouslySetInnerHTML` without sanitizing.
- **Forms bind by `name`.** `value` + `onValueChange` only for search/filter inputs and where the component must read or change the value.
- **Strict TypeScript.** No `any`, `interface` over `type`, `import type`, `@/` alias instead of `../`. Files under 300 lines.

## Path-scoped rules

Detailed rules live in `.claude/rules/` (`shared/` holds the rules about the shared packages). Claude Code and Cursor (through the stubs in `.cursor/rules/`) load them by path automatically. Every other tool: before you edit files matching a glob below, read that rule file.

- `.claude/rules/api-contract.md`: `packages/core/src/types/**`, `apps/*/src/**/services/**/*.ts`, `apps/*/src/**/hooks/**/*.ts`, `**/*.tsx`, `**/tests/**`
- `.claude/rules/boundaries.md`: `apps/**`, `packages/**`
- `.claude/rules/data-fetching.md`: `apps/*/src/**/services/**/*.ts`, `apps/*/src/**/hooks/**/*.ts`, `apps/*/src/lib/**/*.ts`, `apps/*/src/**/*.tsx`, `apps/*/src/**/*.keys.ts`, `packages/core/src/lib/**/*.ts`
- `.claude/rules/forms-and-validation.md`: `apps/*/src/**/schemas/**/*.ts`, `apps/*/src/**/*.tsx`, `packages/ui/src/form/**`
- `.claude/rules/graphify.md`: always relevant
- `.claude/rules/i18n.md`: `apps/*/src/locales/**`, `apps/domain-driven/src/domains/*/locales/**`, `apps/website/src/messages/**`, `apps/website/src/i18n/**`, `packages/locales/**`, `apps/*/src/**/*.tsx`
- `.claude/rules/module-structure.md`: `apps/*/src/modules/**`, `apps/*/src/lib/**`, `packages/**`
- `.claude/rules/permissions.md`: `packages/core/src/utils/permissions.ts`, `apps/*/src/router/guards/**`, `apps/website/src/lib/session.ts`, `apps/website/src/lib/permissions.ts`, `apps/*/src/**/*.tsx`
- `.claude/rules/project-conventions.md`: always relevant
- `.claude/rules/react-ui.md`: `apps/*/src/**/*.tsx`, `packages/ui/src/**/*.tsx`
- `.claude/rules/routing.md`: `apps/*/src/router/**`, `apps/*/src/modules/**/*.routes.tsx`, `apps/domain-driven/src/domains/**/*.routes.tsx`, `apps/website/src/app/**`, `apps/website/src/proxy.ts`
- `.claude/rules/security.md`: `apps/*/src/**/*.tsx`, `apps/*/src/**/*.ts`
- `.claude/rules/shared/accessibility-and-ux.md`: `**/*.tsx`, `packages/ui/src/css/**`, `apps/*/src/css/**`
- `.claude/rules/shared/api.md`: `**/*.ts`, `**/*.tsx`
- `.claude/rules/shared/components.md`: `**/*.tsx`
- `.claude/rules/shared/formatting.md`: `**/*.tsx`, `**/*.ts`
- `.claude/rules/shared/forms.md`: `**/*.tsx`, `**/schemas/**/*.ts`, `packages/ui/src/form/**`
- `.claude/rules/shared/overview.md`: always relevant
- `.claude/rules/shared/permissions.md`: `**/*.tsx`, `**/*.ts`
- `.claude/rules/shared/security.md`: `**/*.tsx`, `**/*.ts`
- `.claude/rules/shared/styling.md`: `packages/ui/src/css/**`, `apps/*/src/css/**`, `**/*.tsx`
- `.claude/rules/shared/tables.md`: `**/*.tsx`, `**/hooks/**/*.ts`, `**/api/**/*.ts`
- `.claude/rules/shared/typescript.md`: `**/*.ts`, `**/*.tsx`
- `.claude/rules/shared/uploads.md`: `**/*.tsx`, `packages/core/src/hooks/**`, `packages/ui/src/form/**`, `**/schemas/**/*.ts`
- `.claude/rules/state-management.md`: `apps/*/src/stores/**`, `apps/*/src/**/stores/**`, `packages/core/src/hooks/**`
- `.claude/rules/testing.md`: `**/*.spec.ts`, `**/*.spec.tsx`, `**/tests/**`, `**/vitest.config.ts`
- `.claude/rules/uploads.md`: `apps/*/src/**/*.tsx`, `packages/core/src/hooks/**`, `packages/ui/src/form/**`, `apps/*/src/**/schemas/**/*.ts`

## Automated checks

- Hooks in `.claude/hooks/` (wired for Claude Code in `.claude/settings.json`, Gemini CLI in `.gemini/settings.json`, Codex in `.codex/hooks.json`, Cursor in `.cursor/hooks.json`): after each edit they run Prettier, RTL / convention / package-boundary / en-ar locale-parity checks, and ESLint on the file. Before edits they block lockfiles, `.env`, `*.generated.ts`, and build output. Before shell commands they block `vitest` without `--run`, force push, `--no-verify`, and `git reset --hard`. Fix what they report before moving on.
- Git hooks (husky, `.husky/`): `pre-commit` runs lint-staged, type-check and a trivy secret scan; `pre-push` runs `pnpm verify` and the unit tests. Never bypass them (`--no-verify`, `HUSKY=0`): fix what they report.
- No hooks in your tool? After editing, run `.claude/hooks/post-edit.sh <file>...` yourself and fix what it prints.

## Skills and subagents

- Skills (`fe-review`, `verify`, `add-endpoint`, `add-translation`, `new-feature`) are in `.claude/skills/`. Cursor reads that folder directly; Gemini CLI and Codex read it through the `.agents/skills` symlink. Their `SKILL.md` files are plain instructions: read and follow them if your tool does not load skills.
- Reviewer and test-writer subagent definitions: `.claude/agents/` (Claude Code), `.gemini/agents/` (Gemini CLI). Cursor reads `.claude/agents/` (its read-only `fe-reviewer` override is in `.cursor/agents/`). Without subagents, apply the checklist in `.claude/agents/fe-reviewer.md` yourself.

## Working style

- For anything touching more than 3 files, propose a plan first and wait for approval.
- Be concise. Show diffs, not whole files. Don't re-explain code I can read.
- Don't add dependencies, edit `package.json` scripts, or change `packageManager`/`engines` without asking.
- Never commit, push, or discard changes unless asked.
- For architecture or "where does X live" questions, if `graphify-out/GRAPH_REPORT.md` exists, read it before grepping the codebase.
