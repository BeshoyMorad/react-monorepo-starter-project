---
paths:
  - "apps/*/src/**/*.tsx"
  - "packages/ui/src/**/*.tsx"
---

# React UI

Components, layout, toasts and test ids are in `shared/components.md`; styling in `shared/styling.md`. In an app:

- A component several apps use goes in `packages/ui/src/` (exported from `packages/ui/src/index.ts`). A component one app uses stays in that app (`src/components/`, or `modules/<feature>/components/`).
- Components are function components with typed props, built on Radix UI (the `radix-ui` package) and Tailwind. Base components are controlled (`value` + `onValueChange`); a prop takes a `ReactNode` or a render function where you would use a slot. Do not add another component library.
- React Compiler lint rules are on: no ref reads or writes during render (update refs in an effect), and hold DOM elements in state (`ref={setElement}`).
- The SPA apps are Vite apps, not SSR: persist auth values through the Zustand `persist` store in `stores/auth.ts`.
- `apps/website` is Next.js: server components by default, `'use client'` only for state, effects and browser APIs. The workspace UI is client code, so server components import it from `src/components/ui.tsx` (the one `'use client'` re-export boundary).
