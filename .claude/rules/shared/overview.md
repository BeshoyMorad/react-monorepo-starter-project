# Shared packages overview

Components, hooks and utilities that more than one app uses live in `packages/`: `@workspace/ui` (components and the design tokens), `@workspace/core` (hooks, API client factory, query client, table and upload ports, yup rules, formatters, utils) and `@workspace/locales` (locale config and the shared messages). They are project code: read them, use them, change them when needed, and check every app that uses what you change.

- **Reuse before you write.** Before creating a component, hook or util, look in `packages/ui/src/ui`, `packages/ui/src/form`, `packages/ui/src/data-table`, `packages/core/src/hooks`, `packages/core/src/utils` and `packages/core/src/lib`. If one exists, use it. If a new primitive seems needed, say so and ask first.
- Where code goes: `lib/` wires an app to a library or a backend and is set up once at startup (`lib/api`, `lib/queryClient`, `lib/table`, `lib/upload`, `lib/yup`); `utils/` holds plain functions you call anywhere (`utils/format`, `utils/apiError`, `utils/labels`, `utils/routeBuilder`...); `constants/` holds fixed data (`constants/testIds`).
- Import shared components from `@workspace/ui` (form fields from `@workspace/ui/form`, primitives from `@workspace/ui/ui/<name>`), hooks from `@workspace/core/hooks`, helpers from `@workspace/core/utils/<name>`.
- Components take their UI text through props (`label`, `labels`, `title`...) with English defaults, and they know no i18n library: each app passes translated text.
- No setup is needed for toasts, formatters or yup messages. Plug-in points exist where the backend differs: `createApiClient` + `setApiClient`, `configureTable`, `configureUpload`, `setApiErrorReader`. Each app sets them once at startup.
- The packages never import an app (see `boundaries.md`).
