import apiClient from './apiClient';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  address: string;
  password: string;
  role?: 'admin' | 'user' | 'owner';
}

export interface CheckEmailRequest {
  email: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    address: string;
    role: string;
  };
}

export const authApi = {
  login: (data: LoginRequest): Promise<AuthResponse> => {
    return apiClient.post('/auth/login', data).then((response) => response.data);
  },

  register: (data: RegisterRequest): Promise<AuthResponse> => {
    console.log('Register API call:', data);
    // Make sure we're sending the correct data structure
    const requestData = {
      name: data.name,
      email: data.email,
      address: data.address,
      password: data.password,
      role: data.role || 'user'
    };
    return apiClient.post('/auth/signup', requestData).then((response) => {
      console.log('Register API response:', response.data);
      return response.data;
    }).catch((error) => {
      console.error('Register API error:', error);
      // Re-throw the error so it can be handled by the caller
      throw error;
    });
  },

  checkEmail: (data: CheckEmailRequest): Promise<{ exists: boolean }> => {
    return apiClient.post('/auth/check-email', data).then((response) => response.data);
  },

  getCurrentUser: (): Promise<AuthResponse['user']> => {
    return apiClient.get('/auth/me').then((response) => response.data);
  },

  updatePassword: (currentPassword: string, newPassword: string) => {
    return apiClient.post('/auth/update-password', { currentPassword, newPassword });
  },
};