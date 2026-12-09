import { redirect, type LoaderFunctionArgs } from 'react-router';
import { useAuthStore } from '@/stores/auth';
import { paths } from '@/router/paths';
import { saveRedirectUrl } from '@/router/redirect';

/** The domains a user may open, when the user object lists them (`user.domains`). */
const userDomains = (user: unknown): string[] | undefined => {
  const domains = (user as { domains?: unknown } | null)?.domains;
  return Array.isArray(domains) ? (domains as string[]) : undefined;
};

/**
 * Loader for pages that need a signed-in user. Pass the domain the route belongs to
 * (`authGuard(args, 'admin')`): a user whose `domains` list does not include it is sent to the
 * access-denied page. A user without a `domains` list can open every domain.
 */
export const authGuard = ({ request }: LoaderFunctionArgs, domain?: string) => {
  const { isAuthenticated, user } = useAuthStore.getState();

  if (!isAuthenticated) {
    const url = new URL(request.url);
    saveRedirectUrl(`${url.pathname}${url.search}`);
    return redirect(paths.auth.login);
  }

  const allowed = userDomains(user);
  if (domain && allowed && !allowed.includes(domain)) return redirect(paths.errors.accessDenied);

  return null;
};
