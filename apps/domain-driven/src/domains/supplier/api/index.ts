import type { ApiResponse } from '@workspace/core/types/api';
import { api } from '@/lib/api/client';
import { apiRoute } from '@/lib/api/endpoints';
import type { SupplierItem } from '../types';

export const supplierApi = {
  getOverview: async () => {
    const response = await api.get<ApiResponse<SupplierItem[]>>(apiRoute('supplier.overview'));
    return response.data;
  },
};
