type Resource = 'admin' | 'supplier' | 'users';
type Action = 'list' | 'detailed_view' | 'create' | 'update' | 'delete';

export type Permission = `${Resource}.${Action}`;

/**
 * What every visitor may do until there is a backend that sends the real list. Replace it with
 * the signed-in user's permissions (see `getSession`).
 */
export const demoPermissions: Permission[] = [
  'admin.list',
  'admin.detailed_view',
  'admin.create',
  'admin.update',
  'admin.delete',
  'supplier.list',
  'supplier.detailed_view',
  'supplier.create',
  'supplier.update',
  'supplier.delete',
  'users.list',
  'users.detailed_view',
];
