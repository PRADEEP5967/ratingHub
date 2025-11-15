import apiClient from './apiClient';

export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: string;
  createdAt: string;
}

export const userApi = {
  updatePassword: (currentPassword: string, newPassword: string) => {
    return apiClient.post('/auth/update-password', { currentPassword, newPassword });
  },
};