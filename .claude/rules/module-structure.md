---
paths:
  - "apps/*/src/modules/**"
  - "apps/*/src/lib/**"
  - "packages/**"
---

# Module structure

- Feature code lives in `apps/<app>/src/modules/<feature>/` (base-template) or `apps/domain-driven/src/domains/<domain>/`. Keep feature-only code there.
- Code several apps use lives in a package: `packages/core` (hooks, utils, API client factory, query client, table and upload ports, types), `packages/ui` (components, form fields, design tokens), `packages/locales` (shared messages, locale config). Move code into a package only when a second app needs it, and update every app that had a copy.
- Match the layout of the module you are editing. Not every folder is required:

```text
apps/base-template/src/modules/<feature>/
  <feature>.routes.tsx     # RouteObject[] (see routing rule)
  <feature>.keys.ts        # createQueryKeys
  pages/                   # page components, default exports
  components/              # feature-only UI
  hooks/                   # feature hooks wrapping useQuery / useMutation
  services/index.ts        # API calls: `api` + `apiRoute()`, typed returns
  schemas/<name>.schema.ts # yup schemas
  stores/                  # Zustand stores for client state only
  types.ts                 # request / response types

apps/domain-driven/src/domains/<domain>/
  <domain>.routes.tsx  <domain>.keys.ts  constants.ts
  api/  components/  layouts/  locales/{en,ar}.json  pages/  stores/  types/
```

- New domain: `pnpm --filter @workspace/domain-driven create:domain <name>`, then the three registration edits it prints.
- Services are an object of `async` functions, for example `authServices.login`. Keep transforms in services or hooks, not in components.
- App-wide wiring (`lib/`, `router/`, `stores/`, `locales/`, `config/`) lives next to `modules/` or `domains/` in each app.
- `modules/doc/` is the component and hook showcase. Do not add product features there.
- `apps/website` is organized by Next.js: `src/app/[locale]/...`, `src/components`, `src/lib`, `src/i18n`, `src/messages`.
