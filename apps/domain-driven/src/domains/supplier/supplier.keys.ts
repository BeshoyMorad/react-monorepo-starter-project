import { createQueryKeys } from '@lukemorales/query-key-factory';

// This domain's query keys. They are not merged into `@/lib/queryKeys`: a domain never depends on
// another one, and the app registry only holds the keys several domains share.
export const supplierKeys = createQueryKeys('supplier', {
  overview: null,
});
