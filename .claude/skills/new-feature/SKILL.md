---
name: new-feature
description: Scaffold a new feature module (apps/base-template/src/modules/<feature>/) or a new domain (apps/domain-driven). Use when asked to add a screen, section, or business feature.
---

# New feature module

First decide the app. Product screens go in `apps/base-template` (module) or `apps/domain-driven` (domain: run `pnpm --filter @workspace/domain-driven create:domain <name>` and follow the three edits it prints, then the steps below). Marketing and SEO pages go in `apps/website` (a page under `src/app/[locale]/`).

Look at `apps/base-template/src/modules/auth/` (service, schema, hook, page, routes) first and mirror it. Reuse before you write: check `packages/ui/src`, `packages/core/src/hooks` and `packages/core/src/utils`.

1. **Layout.** Create only the folders you need under `src/modules/<feature>/`: `<feature>.routes.tsx`, `<feature>.keys.ts`, `pages/`, `components/`, `hooks/`, `services/index.ts`, `schemas/<name>.schema.ts`, `stores/`, `types.ts`.
2. **Paths and routes.** Add the feature's URLs to `paths` in `src/router/paths.ts`; `<feature>.routes.tsx` exports `RouteObject[]` with lazy pages (`lazy: page(() => import(...))`) and `handle.title`. Add the routes to `src/router/appRoutes.ts` (inside `AppLayout`, which carries `authGuard`) or to the route table in `src/router/index.tsx`.
3. **Data.** Use the `add-endpoint` skill for every API call.
4. **Page.** Wrap content in `PageWrapper` from `@workspace/ui` (`title`, `subtitle`, header buttons in `actions`). Lists use `Table`/`InfiniteScrollTable` with `useDataTable`/`useDataInfiniteScroll`. Forms follow the forms rule (react-hook-form + Yup, `Field.*`, `applyApiErrorToForm`).
5. **Text.** Use the `add-translation` skill for every string (en and ar).
6. **Test ids.** Add keys to `TEST_IDS` (`packages/core/src/constants/testIds.ts`) and pass `testId` (rendered as `data-test-id`) on interactive elements.
7. **Quality bar.** Every async view has loading, empty and error states; native elements, labels and alt text (`.claude/rules/shared/accessibility-and-ux.md`); images and files through `Field.*Upload` + `useFormMedia` (`.claude/rules/shared/uploads.md`).
8. **Permissions.** Gate buttons with `can(granted, 'resource.action')` and the route with a guard.
9. **Boundaries.** Feature code stays in the app. If a second app needs something, move the generic part into a package (`.claude/rules/boundaries.md`).
10. **Tests.** Add specs for hooks, services, and schemas. Then run the `verify` skill.

Do not add anything to `modules/doc/`.
