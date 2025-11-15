export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: string;
  createdAt: string;
}

export interface Store {
  id: string;
  name: string;
  email?: string;
  address: string;
  averageRating?: number;
  createdAt: string;
}

export interface Rating {
  id: string;
  storeId: string;
  userId: string;
  ratingValue: number;
  createdAt: string;
}