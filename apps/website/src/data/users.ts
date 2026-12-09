import type { UserItem } from '@/lib/userQuery';

// The demo API (`src/app/api/users`) serves these. Replace it with your backend.
export const USERS: Record<string, UserItem> = {
  '1': {
    id: 1,
    name: 'Admin User',
    email: 'admin@workspace.local',
    role: 'Super Admin',
    status: 'active',
  },
  '2': {
    id: 2,
    name: 'Sarah Connor',
    email: 'sarah@workspace.local',
    role: 'Security Manager',
    status: 'active',
  },
  '3': {
    id: 3,
    name: 'John Doe',
    email: 'john@workspace.local',
    role: 'Developer',
    status: 'inactive',
  },
};

export const userById = (id: string): UserItem =>
  USERS[id] ?? {
    id,
    name: `User #${id}`,
    email: `user${id}@workspace.local`,
    role: 'Member',
    status: 'active',
  };
