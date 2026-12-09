---
name: add-translation
description: Add or change user-facing text in en and ar. Use whenever a component needs a new label, message, placeholder, or error string.
---

# Add translations

Never leave a hard-coded UI string in a component. `.claude/rules/i18n.md` has the layout of each app.

1. Pick where the text belongs:
   - used by more than one app (generic words, errors, yup messages): `packages/locales/src/common/{en,ar}.json` (namespaces `common`, `errors`, `nav`, `yup` are top-level keys);
   - one app: its own namespace file: `apps/base-template/src/locales/{en,ar}/<namespace>.json`, `apps/domain-driven/src/domains/<domain>/locales/{en,ar}.json` (namespace = camelCase domain), or `apps/website/src/messages/{en,ar}/<namespace>.json`.
   Reuse `common` for generic words. Add a new namespace file only for a new feature area.
2. Add the key to **both** `en` and `ar`. The Arabic value must be real Arabic, not a copy of the English text. Keep the key order identical in both files.
3. Namespace files have no wrapper object: `button.json` is `{ "submit": "Submit" }`. Keys are nested only when the existing file nests them.
4. Use `t('<namespace>.<key>')` (react-i18next in the SPA apps, next-intl in the website). Interpolate with `{name}` placeholders, not string concatenation. Use plural syntax for counts. In the website, markup is `<code>..</code>` read with `t.rich`, and an apostrophe right before `<` or `{` is written `''`.
5. New namespace file: base-template and domain-driven pick it up when you run `pnpm --filter @workspace/<app> locales:types`; in the website add it to `src/i18n/messages.ts` and the `Messages` type.
6. Run `pnpm type-check`: it regenerates the locale types and fails on a key that does not exist.

The post-edit hook reports key mismatches between `en` and `ar` as soon as one file is saved.
