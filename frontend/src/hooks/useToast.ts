import { useToastStore } from '../store/toastStore';

export const useToast = () => {
  const { addToast } = useToastStore();

  return {
    toast: addToast,
  };
};