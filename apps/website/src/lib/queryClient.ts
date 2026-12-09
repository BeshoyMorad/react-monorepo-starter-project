import { isServer, type QueryClient } from '@tanstack/react-query';
import { createQueryClient } from '@workspace/core/lib/queryClient';

let browserClient: QueryClient | undefined;

/**
 * The server makes a new client for every request, so one visitor's data never reaches another.
 * The browser keeps one client for the whole session.
 */
export function getQueryClient(): QueryClient {
  if (isServer) return createQueryClient();
  browserClient ??= createQueryClient();
  return browserClient;
}
