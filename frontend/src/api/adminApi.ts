import apiClient from './apiClient';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  address: string;
  role: string;
  createdAt: string;
}

export interface AdminStore {
  id: string;
  name: string;
  email?: string;
  address: string;
  ownerId: string;
  averageRating?: number;
  createdAt: string;
  updatedAt: string;
  _count: {
    ratings: number;
  };
  owner?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface DashboardStats {
  users: number;
  stores: number;
  ratings: number;
  averageRating: number;
}

export interface AddUserRequest {
  name: string;
  email: string;
  address: string;
  password: string;
  role?: 'admin' | 'user' | 'owner';
}

export interface AddStoreRequest {
  name: string;
  email?: string;
  address: string;
  ownerId: string;
}

export const adminApi = {
  // User management
  getAllUsers: (): Promise<{ items: AdminUser[]; total: number; page: number; pageSize: number }> => {
    return apiClient.get('/admin/users').then((response) => response.data);
  },

  getUserById: (id: string): Promise<AdminUser> => {
    return apiClient.get(`/admin/users/${id}`).then((response) => response.data);
  },

  addUser: (data: AddUserRequest): Promise<AdminUser> => {
    return apiClient.post('/admin/users', data).then((response) => response.data);
  },

  updateUser: (id: string, data: Partial<AddUserRequest>): Promise<AdminUser> => {
    return apiClient.put(`/admin/users/${id}`, data).then((response) => response.data);
  },

  deleteUser: (id: string): Promise<void> => {
    return apiClient.delete(`/admin/users/${id}`).then((response) => response.data);
  },

  // Store management
  getAllStores: (): Promise<{ items: AdminStore[]; total: number; page: number; pageSize: number }> => {
    return apiClient.get('/admin/stores').then((response) => response.data);
  },

  addStore: (data: AddStoreRequest): Promise<AdminStore> => {
    return apiClient.post('/admin/stores', data).then((response) => response.data);
  },

  deleteStore: (id: string): Promise<void> => {
    return apiClient.delete(`/admin/stores/${id}`).then((response) => response.data);
  },

  getStoreById: (id: string): Promise<AdminStore> => {
    return apiClient.get(`/admin/stores/${id}`).then((response) => response.data);
  },

  // Dashboard
  getDashboardStats: (): Promise<DashboardStats> => {
    return apiClient.get('/admin/stats').then((response) => response.data);
  },
};