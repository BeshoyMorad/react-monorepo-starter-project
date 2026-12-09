export {};

declare global {
  // What the specs' storage backend wants with every upload. An app declares its own (see
  // `UploadContext` in `@workspace/core/lib/upload`).
  interface UploadContext {
    serviceType: string;
  }
}
