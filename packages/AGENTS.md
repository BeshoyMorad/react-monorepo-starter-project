# Shared packages (`@workspace/*`)

- Everything here is consumed by several apps. Check every consumer before changing an exported API (grep `@workspace/<package>` in `apps/`).
- Never import an app: no `@/` alias, no app stores, no router, no app i18n instance. `packages/core` must not import `@workspace/ui`.
- No browser globals (`window`, `document`, `localStorage`, `navigator`) at module scope. Code here runs in the Next.js `website` on the server too.
- Packages know no router and no i18n library: `Tabs` and `LanguageSwitcher` take `value` and `onValueChange`, and each app wires them. When `core` needs a component (the toast card), the component registers itself.
- `packages/core` keeps `"sideEffects": false`. `packages/ui` keeps `"sideEffects": ["**/*.css"]`.
- Locale text shared by apps goes in `packages/locales/src/common/{en,ar}.json` (both languages, same keys).
- Specs live next to the code: `pnpm --filter @workspace/core test:unit --run <file>` (`ui` the same).
- Full rules: `.claude/rules/boundaries.md`.
