---
paths:
  - "apps/*/src/**/*.tsx"
  - "packages/core/src/hooks/**"
  - "packages/ui/src/form/**"
  - "apps/*/src/**/schemas/**/*.ts"
---

# Uploads

The pipeline is in `shared/uploads.md`. In an app:

- `UploadContext` is declared in the app's `src/types/upload.d.ts` (`serviceType`). Forms call `uploadFormMedia(values, { serviceType: 'PHOTO' }, form.setValue)`.
- The uploader is the app's `src/lib/api/upload.ts` (presigned URL, then PUT), registered with `configureUpload` in `main.tsx`. Another storage means another uploader there, not a mapping layer beside it.
- `extractMediaPayload` keeps the `mediaIdsToAdd` / `mediaUrlsToRemove` names; map them to the API's names in the service.
