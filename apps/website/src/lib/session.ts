import { cookies } from 'next/headers';
import { demoPermissions, type Permission } from './permissions';

export interface SessionUser {
  id?: string | number;
  name?: string;
  email?: string;
  permissions?: Permission[];
  [key: string]: unknown;
}

export interface Session {
  isAuthenticated: boolean;
  user: SessionUser | null;
  permissions: Permission[];
}

/**
 * The signed-in user, read from cookies on the server (`access_token`, `user`): the server can
 * guard a page before it renders it. Cookies, not localStorage: the server cannot read that.
 *
 * Until a backend signs users in, nobody is, and everyone gets the demo permissions.
 */
export async function getSession(): Promise<Session> {
  const store = await cookies();
  const isAuthenticated = Boolean(store.get('access_token')?.value);

  let user: SessionUser | null = null;
  try {
    const raw = store.get('user')?.value;
    user = raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    // A cookie that is not valid JSON is the same as no user.
  }

  return { isAuthenticated, user, permissions: user?.permissions ?? demoPermissions };
}
