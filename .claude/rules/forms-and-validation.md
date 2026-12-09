---
paths:
  - "apps/*/src/**/schemas/**/*.ts"
  - "apps/*/src/**/*.tsx"
  - "packages/ui/src/form/**"
---

# Forms and validation

The fields, rules and binding are in `shared/forms.md`. In an app:

- Schemas live in `modules/<feature>/schemas/<name>.schema.ts` (domain-driven: `domains/<domain>/schemas/`). Export `schema` and the form type derived from it, following `login.schema.ts`:

  ```ts
  export const schema = yup.object({ ... });
  export type LoginValues = yup.InferType<typeof schema>;
  ```

- Pass `label` with the translated field name (`t('...')`). The app's i18n setup calls `setupYupLocale`, so yup messages come from the shared `yup` namespace in `packages/locales/src/common/{en,ar}.json`. A new rule message goes in `defaultYupMessages` (`packages/core/src/lib/yup/messages.ts`) and in both common files; a spec keeps the English JSON equal to the defaults.
- Forms are `useForm({ resolver: yupResolver(schema) })` passed to `<Form form={form} onSubmit={...}>` from `@workspace/ui/ui/form`; give `useForm` the `defaultValues` (an empty string or `false`, `[]` for lists) and let the schema type the values.
- Match the wiring of the nearby form. `Login.tsx` and `useLoginMutation` show server errors mapped with `applyApiErrorToForm(error, setFormErrors(setError), 'password')` (`@workspace/core/utils/formErrors`).
