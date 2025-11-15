import apiClient from './apiClient';

export interface Store {
  id: string;
  name: string;
  email?: string;
  address: string;
  averageRating?: number;
  ownerId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStoreRequest {
  name: string;
  email?: string;
  address: string;
  ownerId: string;
}

export interface UpdateStoreRequest {
  name?: string;
  email?: string;
  address?: string;
}

export const storeApi = {
  getAllStores: (query?: string): Promise<{ items: Store[]; total: number; page: number; pageSize: number }> => {
    const params = query ? { q: query } : {};
    return apiClient.get('/user/stores', { params }).then((response) => response.data);
  },

  searchStores: (query: string): Promise<{ items: Store[]; total: number; page: number; pageSize: number }> => {
    return apiClient.get('/user/stores/search', { params: { q: query } }).then((response) => response.data);
  },

  getStoreById: (id: string): Promise<Store> => {
    return apiClient.get(`/user/stores/${id}`).then((response) => response.data);
  },

  createStore: (data: CreateStoreRequest): Promise<Store> => {
    return apiClient.post('/admin/stores', data).then((response) => response.data);
  },

  updateStore: (id: string, data: UpdateStoreRequest): Promise<Store> => {
    return apiClient.put(`/admin/stores/${id}`, data).then((response) => response.data);
  },

  deleteStore: (id: string): Promise<void> => {
    return apiClient.delete(`/admin/stores/${id}`).then((response) => response.data);
  },
};