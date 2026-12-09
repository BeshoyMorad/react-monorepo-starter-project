---
paths:
  - "apps/**"
  - "packages/**"
---

# Import boundaries

- No relative imports across `apps/*` or `packages/*`. Share code through `@workspace/core`, `@workspace/ui` or `@workspace/locales`. Inside an app, use the `@/` alias.
- Packages never import an app: no `@/` alias, no app stores, no app i18n instance, no router. App-level i18n and wiring stay in the app.
- `packages/core` must not import `@workspace/ui`. When core needs a component (the toast card), the component registers itself (`registerToastComponents`).
- Packages are SSR-safe because `apps/website` runs them on the server: no `window`, `document`, `localStorage` or `navigator` at module scope; read them inside a function or an effect.
- `packages/core` keeps `"sideEffects": false`. `packages/ui` keeps `"sideEffects": ["**/*.css"]` so global styles survive tree-shaking.
- Packages know no router and no i18n library: `Tabs` and `LanguageSwitcher` take `value` and `onValueChange`, and each app wires them (`RouteTabs`, `components/LanguageSwitcher.tsx`, `LocaleSwitcher`).
- `apps/domain-driven` follows `app (router, layouts, stores) -> domains -> packages` inside its `src/`, and a domain never imports another domain (ESLint enforces it).
- When two apps need the same code, move the generic part into the right package and update both apps. Do not copy it.
