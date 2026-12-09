import { mergeQueryKeys } from '@lukemorales/query-key-factory';
import { authKeys } from '@/domains/auth/auth.keys';

/**
 * Registry for the app-wide TanStack Query keys (auth).
 * A domain keeps its own keys in `domains/<domain>/<domain>.keys.ts` (createQueryKeys) and uses
 * them directly: registering them here would make domains depend on each other.
 */
export const queryKeys = mergeQueryKeys(authKeys);
