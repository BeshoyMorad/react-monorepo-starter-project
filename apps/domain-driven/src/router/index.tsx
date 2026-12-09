import { createBrowserRouter, Navigate, type RouteObject } from 'react-router';
import RootLayout from '@/layouts/RootLayout';
import RouteError from '@/layouts/RouteError';
import NoInternet from '@/pages/errors/NoInternet';
import { paths } from './paths';
import { offlineGuard } from './guards';
import { page } from './page';
import { authRoutes } from '@/domains/auth/auth.routes';
import { adminRoutes } from '@/domains/admin/admin.routes';
import { supplierRoutes } from '@/domains/supplier/supplier.routes';

/** Every domain's routes. A new domain adds its `<domain>Routes` here (see `pnpm create:domain`). */
export const domainRoutes: RouteObject[] = [...authRoutes, ...adminRoutes, ...supplierRoutes];

export const routes: RouteObject[] = [
  {
    Component: RootLayout,
    ErrorBoundary: RouteError,
    // Shown on first load while the guards run and the first page's code arrives: a blank screen
    // for a few milliseconds instead of a flash of half-built layout.
    HydrateFallback: () => null,
    // Runs before every navigation: a page change while offline goes to the no-internet page.
    // Guards are wrapped so they are read when a navigation runs, not while this module loads:
    // the guards import the store, which imports this router (see importOrder.spec.ts).
    loader: (args) => offlineGuard(args),
    shouldRevalidate: () => true,
    children: [
      // The landing URL goes to the first portal.
      { path: paths.dashboard.root, element: <Navigate to={paths.admin.root} replace /> },
      ...domainRoutes,
      {
        path: paths.errors.accessDenied,
        lazy: page(() => import('@/pages/errors/AccessDenied')),
        handle: { title: 'Access Denied' },
      },
      {
        path: paths.errors.serverError,
        lazy: page(() => import('@/pages/errors/InternalServerError')),
        handle: { title: 'Internal Server Error' },
      },
      {
        path: paths.errors.noInternet,
        // In the main bundle, not lazy: it is shown when the network is gone, so it can't be fetched.
        Component: NoInternet,
        handle: { title: 'No Internet Connection' },
      },
      {
        path: '*',
        lazy: page(() => import('@/pages/errors/NotFound')),
        handle: { title: 'Page Not Found' },
      },
    ],
  },
];

// Stores and API code import this router directly and call `router.navigate()`. The import loop
// (router → guards → store → router) is safe: the router is only used when a function runs.
const router = createBrowserRouter(routes);

export default router;
