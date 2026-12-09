import axios, { type AxiosInstance } from 'axios';

export interface ApiClientOptions {
  baseURL: string;
  /** Milliseconds before a request fails. */
  timeout?: number;
}

/**
 * A client with nothing but its defaults. Request and response behavior (auth header, 401/403/500
 * handling, token refresh, offline) is the app's: attach it with `client.interceptors.request.use`
 * and `client.interceptors.response.use`, then pass the client to `setApiClient`.
 */
export function createApiClient({ baseURL, timeout = 10000 }: ApiClientOptions): AxiosInstance {
  return axios.create({
    baseURL,
    timeout,
    headers: { 'X-Requested-With': 'XMLHttpRequest' },
  });
}

let shared: AxiosInstance | null = null;

/** Registers the app's client, once at startup. `fetchTableData` and the shared hooks use it. */
export function setApiClient(client: AxiosInstance): void {
  shared = client;
}

export function getApiClient(): AxiosInstance {
  if (!shared) {
    throw new Error('[api] No client set. Call setApiClient(createApiClient({ baseURL })) first.');
  }
  return shared;
}
