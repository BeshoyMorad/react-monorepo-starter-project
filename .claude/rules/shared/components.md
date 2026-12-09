---
paths:
  - "**/*.tsx"
---

# Shared components

- Function components with a typed props interface. Two-way values are `value` + `onValueChange`; events are callback props (`onConfirm`, `onCancel`).
- Primitives live in `packages/ui/src/ui/` (Radix UI with the shared design tokens): Button, Dialog, DropdownMenu, Popover, Combobox, Tooltip, Card, Table and others. Use them; do not hand-roll menus, dialogs or popovers.
- Overlays: `ConfirmDialog` for yes/no and destructive actions, `FormDialog` for a form in a dialog. Do not build another modal wrapper.
- States: `EmptyPlaceholder`, `ErrorPlaceholder` (`full-page` for a whole error page) and `ui/skeleton` for loading. `StatusBadge` for statuses.
- Page frame: `PageWrapper` with `title` and `subtitle`; header buttons go in its `actions` prop.
- Toasts: `success`, `error`, `warn`, `info` or `notify` from `@workspace/core/utils/toast`, shown by the `Toaster` from `@workspace/ui` (mount it once: `App.tsx` in the SPAs, `Providers.tsx` in the website). Do not call `sonner` directly.
- Icons: the `Icon` component from `@workspace/ui` with the icon class in its `icon` prop.
- Interactive elements and key boundaries get `data-test-id` from `TEST_IDS` in `@workspace/core/constants/testIds`. Add new keys there; no string literals.
