import { createApiClient, setApiClient } from '@workspace/core/lib';
import { config } from '@/config/env';

// This app's client: the shared defaults from `@workspace/core`. The auth header, 401/403/500
// handling and token refresh are attached in `./interceptors` by `main.tsx`.
export const api = createApiClient({ baseURL: config.apiBaseUrl });

// `fetchTableData` and the shared hooks read the client from here.
setApiClient(api);
