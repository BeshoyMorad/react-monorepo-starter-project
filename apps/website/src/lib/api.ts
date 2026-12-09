import { createApiClient, fetchTableData, setApiClient } from '@workspace/core/lib';
import { configureTable } from '@workspace/core/lib/table';
import { config } from '@/config/env';

// One client for the server (SSR prefetching) and the browser. It holds no user state, so the
// server can share it between requests; per-user data goes in the request, never in this module.
export const api = createApiClient({ baseURL: config.apiBaseUrl });

setApiClient(api);

// Every table fetches with this client and reads the starter backend contract.
configureTable({ fetcher: fetchTableData });
