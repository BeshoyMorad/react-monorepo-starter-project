import type { RouteObject } from 'react-router';
import { authGuard } from '@/router/guards';
import { page } from '@/router/page';
import { paths } from '@/router/paths';

export const adminRoutes: RouteObject[] = [
  {
    path: paths.admin.root,
    // Wrapped so the guard is read when a navigation runs (see router/importOrder.spec.ts).
    loader: (args) => authGuard(args, 'admin'),
    lazy: page(() => import('./layouts/AdminLayout')),
    children: [
      {
        index: true,
        lazy: page(() => import('./pages/AdminDashboard')),
        handle: { title: 'Admin Dashboard' },
      },
    ],
  },
];
