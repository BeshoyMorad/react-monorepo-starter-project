import { queryOptions } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { apiRoute } from '@/lib/endpoints';

export interface UserItem {
  id: string | number;
  name: string;
  email: string;
  role?: string;
  status?: string;
}

/**
 * The query of one user. The server prefetches it and the browser reads it, so the page ships its
 * data in the HTML and the browser asks for nothing on load.
 */
export const userQueryOptions = (id: string | number) =>
  queryOptions({
    queryKey: ['users', 'details', id],
    queryFn: async (): Promise<UserItem> => {
      const { data } = await api.get<UserItem>(apiRoute('users.detail', { id }));
      return data;
    },
    staleTime: 60_000,
  });
