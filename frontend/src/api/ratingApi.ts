import apiClient from './apiClient';

export interface Rating {
  id: string;
  userId: string;
  storeId: string;
  ratingValue: number;
  createdAt: string;
  user?: {
    name: string;
  };
  store?: {
    name: string;
  };
}

export interface SubmitRatingRequest {
  storeId: string;
  ratingValue: number;
}

export interface UpdateRatingRequest {
  ratingValue: number;
}

export interface StoreRatingsResponse extends Rating {
  user: {
    name: string;
  };
}

export interface UserRatingsResponse extends Rating {
  store: {
    name: string;
  };
}

export const ratingApi = {
  submitRating: (data: SubmitRatingRequest): Promise<Rating> => {
    return apiClient.post('/user/ratings', data).then((response) => response.data);
  },

  updateRating: (storeId: string, data: UpdateRatingRequest): Promise<Rating> => {
    return apiClient.put(`/user/ratings/${storeId}`, data).then((response) => response.data);
  },

  getStoreRatings: (storeId: string): Promise<Rating[]> => {
    return apiClient.get(`/user/stores/${storeId}/ratings`).then((response) => response.data);
  },

  getUserRatings: (): Promise<Rating[]> => {
    return apiClient.get('/user/ratings').then((response) => response.data);
  },
};