import { describe, it, expect, beforeEach } from 'vitest';
import type { LoaderFunctionArgs } from 'react-router';
// The store first: it imports the router, which imports the guards, which import the store again.
import { useAuthStore } from '@/stores/auth';
import { paths } from '@/router/paths';
import { authGuard } from './authGuard';

const args = (url = 'http://localhost/admin') =>
  ({ request: new Request(url), params: {}, context: {} }) as LoaderFunctionArgs;

const locationOf = (result: unknown) => (result as Response).headers.get('Location');

const signIn = (user: unknown) => useAuthStore.setState({ isAuthenticated: true, user });

beforeEach(() => {
  sessionStorage.clear();
  signIn(null);
});

describe('authGuard', () => {
  it('sends a signed-out user to the login page', () => {
    useAuthStore.setState({ isAuthenticated: false });

    expect(locationOf(authGuard(args(), 'admin'))).toBe(paths.auth.login);
  });

  it('lets a signed-in user through when the route has no domain', () => {
    expect(authGuard(args())).toBeNull();
  });

  it('lets a user without a domain list open every domain', () => {
    signIn({ name: 'Ada' });

    expect(authGuard(args(), 'admin')).toBeNull();
    expect(authGuard(args(), 'supplier')).toBeNull();
  });

  it('lets a user open only the domains in their list', () => {
    signIn({ domains: ['supplier'] });

    expect(authGuard(args(), 'supplier')).toBeNull();
    expect(locationOf(authGuard(args(), 'admin'))).toBe(paths.errors.accessDenied);
  });
});
