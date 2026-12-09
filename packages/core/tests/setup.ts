import '@testing-library/jest-dom/vitest';
import { beforeAll, afterEach, afterAll } from 'vitest';
import { setupServer } from 'msw/node';
import { cleanup, configure } from '@testing-library/react';
import { createApiClient, fetchTableData, setApiClient } from '@workspace/core/lib';
import { configureTable } from '@workspace/core/lib/table';

export const server = setupServer();

// Browser APIs jsdom lacks.
Element.prototype.scrollIntoView ??= function scrollIntoView() {};
window.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList;

// Elements are found by `data-test-id` (`TEST_IDS`): `screen.getByTestId(TEST_IDS.x.y)`.
configure({ testIdAttribute: 'data-test-id' });

// The same table backend an app sets up: the `{ data, meta }` envelope over the Axios client.
setApiClient(createApiClient({ baseURL: 'http://localhost' }));
configureTable({ fetcher: fetchTableData });

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'bypass' });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

export * from './render';
