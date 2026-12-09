import type { ApiResponse } from '@workspace/core/types/api';
import { api } from '@/lib/api/client';
import { apiRoute } from '@/lib/api/endpoints';
import type { AdminItem } from '../types';

export const adminApi = {
  getOverview: async () => {
    const response = await api.get<ApiResponse<AdminItem[]>>(apiRoute('admin.overview'));
    return response.data;
  },
};
