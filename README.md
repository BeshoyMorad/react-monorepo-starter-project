# React Multi-Tenant Enterprise Monorepo Starter

A production-ready, white-label, multi-tenant monorepo built with **React 19**, **Vite**, **Next.js**, **TypeScript**, **Turborepo** and **pnpm workspaces**.

Teams use it to scaffold, build and deploy several branded apps that share business logic, design tokens and UI components, while each tenant keeps its own theme, API client and deployment.

---

## Architecture

```text
├── apps/
│   ├── base-template/        # Vite React SPA: modules, showcase of every component and hook
│   ├── domain-driven/        # Vite React SPA: domain layering (auth, admin, supplier)
│   └── website/              # Next.js 16 App Router: SSR, SSG, ISR, next-intl
│
├── packages/
│   ├── ui/                   # Components, form fields, data tables, design tokens (Tailwind v4)
│   ├── core/                 # Hooks, API client factory, query client, table/upload ports, yup, utils
│   ├── locales/              # Locale config, formats, shared en/ar messages
│   ├── eslint-config/        # Shared ESLint flat config (React, TypeScript, Prettier)
│   └── tsconfig/             # Shared tsconfig presets (base, react, next, node)
│
├── scripts/
│   ├── add-tenant.js         # Scaffold a tenant from one of the three apps
│   ├── remove-tenant.js      # Remove a tenant
│   └── verify.mjs            # Format check, lint, type-check, build, audit and scan
│
├── .claude/ .cursor/ .gemini/ .codex/ + AGENTS.md   # Rules, skills and hooks for AI coding assistants
├── pnpm-workspace.yaml       # Workspace definition
└── turbo.json                # Task pipeline and cache
```

The three apps are independent deployables. They share code only through the `@workspace/*` packages: no relative imports across `apps/*`, and a package never imports an app (`.claude/rules/boundaries.md`).

---

## Quick start

Requirements: **Node.js 24** (`.nvmrc`) and **pnpm 12** (`packageManager`).

```bash
pnpm install

# Each app validates its environment at startup
cp apps/base-template/.env.example apps/base-template/.env
cp apps/domain-driven/.env.example apps/domain-driven/.env
cp apps/website/.env.example apps/website/.env

pnpm dev:base       # http://localhost:3000, the showcase is the home page
pnpm dev:domain     # http://localhost:3003
pnpm dev:website    # http://localhost:3005
```

`pnpm dev` runs every app at once through Turborepo.

### Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` / `pnpm build` | Run or build every app (Turbo, cached) |
| `pnpm dev:<app>` / `pnpm build:<app>` | One app: `base`, `domain`, `website` (and every tenant you add) |
| `pnpm type-check` | Type-check every package and app (Turbo) |
| `pnpm lint` / `pnpm lint:fix` | ESLint (`lint:fix` runs from the root) |
| `pnpm test:unit -- --run` | Vitest in `core`, `ui`, `base-template` and `domain-driven` |
| `pnpm format` | Prettier |
| `pnpm verify` | Read-only gate: Prettier check, ESLint, type-check, build, `pnpm audit` (high and critical) and a trivy scan. One line per step, exit 1 if any failed. `--fix` formats and fixes lint first, `--fast` skips build, audit and scan, `--only lint,build` picks steps |
| `pnpm audit:deps` / `pnpm scan` | `pnpm audit --audit-level high`, trivy (HIGH and CRITICAL vulnerabilities and secrets) |
| `pnpm analyze:<app>` | Bundle treemap of one app: `base`, `domain` (opens `stats.html`) or `website` (`next experimental-analyze`) |
| `pnpm --filter @workspace/<name> <script>` | Run any script of one project |

### Checks and git hooks

`pnpm install` turns on the git hooks (husky):

- **pre-commit:** lint-staged on the staged files, then `pnpm type-check` and a trivy secret scan.
- **pre-push:** `pnpm verify`, then the unit tests (`turbo run test:unit -- --run --passWithNoTests`).

`verify` skips a step it cannot run (offline, trivy not installed, no such script) and lists it as skipped; a skip is not a pass. The scan needs trivy: `brew install trivy`. Bypass the hooks only on purpose, for example `HUSKY=0 git push`.

One spec file: `pnpm --filter @workspace/base-template test:unit --run <file>`. Plain `vitest` starts watch mode.

---

## The apps

### `base-template`

The reference app: React Router, Zustand auth store, TanStack Query, react-i18next (English and Arabic, RTL), and a showcase under `src/modules/doc` with a live example and code of every component, form field and hook. Features live in `src/modules/<feature>`.

### `domain-driven`

The same infrastructure with domain layering: `app (router, layouts, stores) -> domains -> packages`. Each domain (`auth`, `admin`, `supplier`) owns its routes, query keys, store, API module and translations, and **a domain never imports another domain**: ESLint enforces it.

```bash
pnpm --filter @workspace/domain-driven create:domain inventory
```

scaffolds `src/domains/inventory/` (api, layout, page, store, types, locales, routes, keys) and prints the three lines that register it (`paths.ts`, `router/index.tsx`, `endpoints.ts`). `authGuard(args, 'inventory')` also limits a route to users whose `domains` list includes it.

### `website`

Next.js 16 (App Router) with `next-intl` (`/` English, `/ar` Arabic, RTL). The pages show each rendering mode:

| Page | Mode |
| --- | --- |
| `/` | SSR (`dynamic = 'force-dynamic'`) |
| `/dashboard` | SSR, TanStack Query prefetch and hydration, server-side permission guard from cookies |
| `/table-example` | Client-side `useDataTable` |
| `/ssg-example` | SSG (`dynamic = 'force-static'`) |
| `/isr-example` | ISR (`revalidate = 60`, stale-while-revalidate) |

Server components import the workspace UI through `src/components/ui.tsx`, the one `'use client'` boundary, so the packages stay free of Next.js directives. `apps/website/AGENTS.md` lists the rules for this app.

---

## Shared packages

| Package | Purpose |
| --- | --- |
| `@workspace/ui` | Radix-based primitives, form fields (`Field.*`), data tables, dialogs, charts, placeholders, the design tokens in `src/css` (`@workspace/ui/styles`) |
| `@workspace/core` | `createApiClient`, `createQueryClient`, `useDataTable`, `useFormMedia`, table and upload ports, yup rules, formatters, permissions, `TEST_IDS`, API types |
| `@workspace/locales` | `SUPPORTED_LOCALES`, formats, locale helpers, and the shared `common`, `errors`, `nav`, `yup` messages (`en`, `ar`) |
| `@workspace/eslint-config` | The lint rules every project uses |
| `@workspace/tsconfig` | `base.json`, `react.json`, `next.json`, `node.json` |

Rules of the packages: SSR-safe (no browser globals at module scope), no router, no i18n library, no import of an app, `core` never imports `ui`. Apps wire the pieces that differ: the API client and interceptors, the router, the language switcher, the toast card.

---

## White-labeling and theming

The design system lives in `packages/ui/src/css`. Each app (and tenant) imports it and overrides its brand tokens in `src/css/theme.css`:

```css
/* apps/<tenant>/src/css/index.css */
@import '@workspace/ui/styles';
@import './theme.css';

/* apps/<tenant>/src/css/theme.css */
@theme {
  --color-primary: #04a8df;
}
:root {
  --color-primary: #04a8df;
}
```

Light and dark mode, and RTL for Arabic, come with the tokens and the logical Tailwind classes.

---

## Multi-tenant automation

```bash
pnpm tenant:add <name> [template] [port]
pnpm tenant:add <name> --template=<base-template|domain-driven|website> [--port=<port>]

pnpm tenant:add acme                      # Vite SPA from base-template
pnpm tenant:add portal domain-driven 3004
pnpm tenant:add landing website 3005

pnpm tenant:remove acme
```

`tenant:add` copies the chosen app to `apps/<name>`, renames the package to `@workspace/<name>`, sets the port (Vite config, or the Next.js scripts and API default), updates the page title or the site name, adds `dev:<name>` and `build:<name>` to the root `package.json` and runs `pnpm install`. The three source apps cannot be removed or used as a tenant name.

---

## Internationalization

English and Arabic everywhere, with the same keys in both files (a hook checks this on every edit).

- Shared messages: `packages/locales/src/common/{en,ar}.json`.
- `base-template`: `src/locales/{en,ar}/<namespace>.json`. `domain-driven`: `src/domains/<domain>/locales/{en,ar}.json`. `website`: `src/messages/{en,ar}/<namespace>.json`.
- After adding a namespace to a Vite app: `pnpm --filter @workspace/<app> locales:types` (the dev server and `type-check` do it too).

---

## AI coding assistants

`AGENTS.md` is the shared entry point for Claude Code, Codex, Gemini CLI and Cursor. `.claude/rules` (path-scoped, with `shared/` for the packages), `.claude/skills` (`verify`, `fe-review`, `add-endpoint`, `add-translation`, `new-feature`), `.claude/agents` and the hooks in `.claude/hooks` (formatting, RTL, conventions, package boundaries, locale parity, lint; protection of lockfiles, `.env` and build output) are wired for each tool.

---

## CI/CD and deployment

Each Vite app builds to its own `dist/` and each Next.js app to `.next/`. Turborepo caches the tasks, so a pipeline rebuilds only what changed. `pnpm type-check`, `pnpm lint`, `pnpm test:unit -- --run` and `pnpm build` are the four commands to run in CI. Vite apps include a small Express `server.js` (Helmet headers) for container deployments.
