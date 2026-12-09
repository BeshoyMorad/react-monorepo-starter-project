import { createRoutes } from '@workspace/core/utils/routeBuilder';

// Every backend URL this site calls, by name (see `createRoutes` in `@workspace/core`).
export const {
  routes,
  route: apiRoute,
  endpoint: apiEndpoint,
} = createRoutes({
  // USERS
  'users.list': { uri: 'users', method: 'GET' },
  'users.detail': { uri: 'users/{id}', method: 'GET' },

  // AUTH
  'auth.login': { uri: 'login', method: 'POST' },
  'auth.logout': { uri: 'logout', method: 'POST' },
  'auth.profile': { uri: 'profile', method: 'GET' },
});
