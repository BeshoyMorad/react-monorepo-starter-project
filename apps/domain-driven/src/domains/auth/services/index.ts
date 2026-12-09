import type { ApiResponse } from '@workspace/core/types/api';
import type { LoginRequest, LoginResponse } from '@/domains/auth/types';
import { api } from '@/lib/api/client';
import { apiRoute } from '@/lib/api/endpoints';

export const authServices = {
  login: async (payload: LoginRequest) => {
    const response = await api.post<ApiResponse<LoginResponse>>(apiRoute('auth.login'), payload);
    return response.data;
  },
};
