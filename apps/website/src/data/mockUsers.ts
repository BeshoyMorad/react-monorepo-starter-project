import type { TableParams } from '@workspace/core/hooks';

export interface WebsiteMockUser {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'User';
  status: 'active' | 'inactive' | 'pending';
}

export interface WebsiteUserFilters {
  role?: string;
  status?: string;
}

export const MOCK_WEBSITE_USERS: WebsiteMockUser[] = [
  { id: 1, name: 'Ahmed Hassan', email: 'ahmed@example.com', role: 'Admin', status: 'active' },
  { id: 2, name: 'Sara Mohamed', email: 'sara@example.com', role: 'User', status: 'active' },
  { id: 3, name: 'Omar Ali', email: 'omar@example.com', role: 'User', status: 'inactive' },
  { id: 4, name: 'Mariam Samir', email: 'mariam@example.com', role: 'Manager', status: 'active' },
  { id: 5, name: 'Youssef Ahmed', email: 'youssef@example.com', role: 'User', status: 'pending' },
  { id: 6, name: 'Nour Khaled', email: 'nour@example.com', role: 'User', status: 'active' },
  { id: 7, name: 'Karim Mostafa', email: 'karim@example.com', role: 'Admin', status: 'inactive' },
  { id: 8, name: 'Salma Adel', email: 'salma@example.com', role: 'Manager', status: 'active' },
  { id: 9, name: 'Hassan Mahmoud', email: 'hassan@example.com', role: 'User', status: 'pending' },
  { id: 10, name: 'Layla Ibrahim', email: 'layla@example.com', role: 'Admin', status: 'active' },
  { id: 11, name: 'Tarek Ziad', email: 'tarek@example.com', role: 'User', status: 'inactive' },
  { id: 12, name: 'Dina Farouk', email: 'dina@example.com', role: 'Manager', status: 'active' },
  { id: 13, name: 'Ziad Nabil', email: 'ziad@example.com', role: 'User', status: 'active' },
  { id: 14, name: 'Rania Said', email: 'rania@example.com', role: 'User', status: 'pending' },
  { id: 15, name: 'Amr Fouad', email: 'amr@example.com', role: 'Admin', status: 'active' },
  { id: 16, name: 'Mona Yassin', email: 'mona@example.com', role: 'User', status: 'active' },
  { id: 17, name: 'Khaled Ezz', email: 'khaled@example.com', role: 'Manager', status: 'inactive' },
  { id: 18, name: 'Nadia Soliman', email: 'nadia@example.com', role: 'User', status: 'active' },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Stands in for a backend: filters, sorts and pages the mock users like an offset-paginated API. */
export const getMockWebsiteUsers = async (params: TableParams) => {
  const { page = 1, limit = 5, search, sortKey, order } = params;
  // The default contract sends filters as `filters[role]`.
  const role = (params['filters[role]'] ?? params.role) as string | undefined;

  let users = [...MOCK_WEBSITE_USERS];

  const normalizedSearch = search?.trim().toLowerCase();
  if (normalizedSearch) {
    users = users.filter((user) =>
      [user.name, user.email, user.role].some((value) =>
        value.toLowerCase().includes(normalizedSearch)
      )
    );
  }

  if (role && role !== 'all') {
    users = users.filter((user) => user.role === role);
  }

  if (sortKey) {
    users.sort((a, b) => {
      const aValue = a[sortKey as keyof WebsiteMockUser];
      const bValue = b[sortKey as keyof WebsiteMockUser];
      const comparison = String(aValue).localeCompare(String(bValue), undefined, {
        numeric: true,
        sensitivity: 'base',
      });
      return order === 'DESC' ? -comparison : comparison;
    });
  }

  const totalItems = users.length;
  const totalPages = Math.ceil(totalItems / limit);
  const start = (page - 1) * limit;

  await delay(250);

  return {
    data: users.slice(start, start + limit),
    meta: {
      totalItems,
      currentPage: page,
      itemsPerPage: limit,
      totalPages,
      hasPreviousPage: page > 1,
      hasNextPage: page < totalPages,
    },
  };
};
