import { create } from 'zustand';

interface ToastState {
  id: string;
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
  duration?: number;
  style?: React.CSSProperties;
}

interface ToastStoreState {
  toasts: ToastState[];
  addToast: (toast: Omit<ToastState, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

let toastId = 0;

export const useToastStore = create<ToastStoreState>((set) => ({
  toasts: [],

  addToast: (toast) => {
    const id = `toast-${toastId++}`;
    
    // Apply default styling according to project specification
    const styledToast = {
      ...toast,
      id,
      style: {
        borderRadius: '12px',
        background: '#333',
        color: '#fff',
        padding: '16px',
        fontWeight: '500',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        ...toast.style,
      },
      duration: toast.duration || 4000, // Default duration of 4000ms
    };
    
    set((state) => ({
      toasts: [...state.toasts, styledToast],
    }));

    // Auto remove toast after specified duration
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, styledToast.duration);
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },

  clearToasts: () => {
    set({ toasts: [] });
  },
}));