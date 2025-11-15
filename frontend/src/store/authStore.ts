import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { authApi, type LoginRequest, type RegisterRequest } from '@/api/authApi';

export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, address: string, password: string, role?: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<User | null>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email, password) => {
        try {
          const data = await authApi.login({ email, password } as LoginRequest);
          localStorage.setItem('token', data.token);
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
          });
          
          // Return the user data so the calling component can handle redirection
          return data.user;
        } catch (error) {
          throw new Error('Login failed');
        }
      },

      register: async (name, email, address, password, role = 'user') => {
        try {
          console.log('Register store call:', { name, email, address, password, role });
          // Include role in the registration request and ensure proper data structure
          const requestData: RegisterRequest = {
            name,
            email,
            address,
            password,
            role: role as 'admin' | 'user' | 'owner' | undefined
          };
          const data = await authApi.register(requestData);
          console.log('Register store response:', data);
          
          // Instead of automatically logging in, redirect to login page
          // Remove token storage and authentication state setting
          if (typeof window !== 'undefined') {
            window.location.assign('/login?registered=true');
          }
        } catch (error: any) {
          console.error('Register store error:', error);
          // Provide more detailed error information
          let errorMessage = 'Registration failed';
          if (error.response?.data?.message) {
            errorMessage = error.response.data.message;
            // Handle the specific "Email already registered" error
            if (errorMessage === 'Email already registered') {
              errorMessage = 'Email already registered. Please use a different email or try logging in.';
            }
          } else if (error.response?.data?.errors) {
            // Handle Zod validation errors
            const validationErrors = error.response.data.errors;
            if (validationErrors.fieldErrors) {
              // Format field-specific errors
              errorMessage = Object.entries(validationErrors.fieldErrors)
                .map(([field, errors]) => `${field}: ${Array.isArray(errors) ? errors.join(', ') : errors}`)
                .join('; ');
            } else {
              // Handle other validation errors
              errorMessage = Object.values(validationErrors).flat().join(', ') || errorMessage;
            }
          } else if (error.message) {
            errorMessage = error.message;
          }
          throw new Error(errorMessage);
        }
      },

      logout: () => {
        try {
          // Remove token from localStorage
          localStorage.removeItem('token');
          
          // Update store state
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
          
          // Redirect to login page
          if (typeof window !== 'undefined') {
            window.location.assign('/login');
          }
        } catch (error) {
          console.error('Logout error:', error);
          // Even if there's an error, still redirect to login
          if (typeof window !== 'undefined') {
            window.location.assign('/login');
          }
        }
      },

      checkAuth: async () => {
        try {
          const token = localStorage.getItem('token');
          if (token) {
            const user = await authApi.getCurrentUser();
            set({
              user,
              token,
              isAuthenticated: true,
            });
            
            // Return user data so components can handle redirection
            return user;
          }
          return null;
        } catch (error) {
          localStorage.removeItem('token');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
          return null;
        }
      },

    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);