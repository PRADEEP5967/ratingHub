import apiClient from './apiClient';
import { CreateStoreRequest } from './storeApi';

export interface OwnerStore {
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
}

// Interface for store creation by owner (without ownerId)
export interface CreateOwnerStoreRequest {
  name: string;
  email?: string;
  address: string;
}

export interface Rater {
  user: {
    id: string;
    name: string;
    email: string;
  };
  store: {
    id: string;
    name: string;
  };
  ratingValue: number;
  ratedAt: string;
}

export interface AverageRating {
  storeId: string;
  storeName: string;
  averageRating: number;
  ratingsCount: number;
}

export const ownerApi = {
  // Create a new store
  addStore: (data: CreateOwnerStoreRequest): Promise<OwnerStore> => {
    return apiClient.post('/owner/stores', data).then((response) => response.data);
  },

  // List stores owned by the current owner
  getStores: (): Promise<{ items: OwnerStore[] }> => {
    return apiClient.get('/owner/stores').then((response) => response.data);
  },

  // Delete a store
  deleteStore: (id: string): Promise<void> => {
    return apiClient.delete(`/owner/stores/${id}`).then((response) => response.data);
  },

  // Get users who rated the owner's stores
  getRaters: (): Promise<{ items: Rater[] }> => {
    return apiClient.get('/owner/raters').then((response) => response.data);
  },

  // Get average ratings for the owner's stores
  getAverageRatings: (): Promise<{ items: AverageRating[] }> => {
    return apiClient.get('/owner/average-rating').then((response) => response.data);
  },
};