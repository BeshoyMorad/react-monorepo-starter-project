import type { RouteObject } from 'react-router';
import { authGuard } from '@/router/guards';
import { page } from '@/router/page';
import { paths } from '@/router/paths';

export const supplierRoutes: RouteObject[] = [
  {
    path: paths.supplier.root,
    // Wrapped so the guard is read when a navigation runs (see router/importOrder.spec.ts).
    loader: (args) => authGuard(args, 'supplier'),
    lazy: page(() => import('./layouts/SupplierLayout')),
    children: [
      {
        index: true,
        lazy: page(() => import('./pages/SupplierDashboard')),
        handle: { title: 'Supplier Dashboard' },
      },
    ],
  },
];
