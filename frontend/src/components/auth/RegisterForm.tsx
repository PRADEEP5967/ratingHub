import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { authApi } from '../../api/authApi';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '../../hooks/useToast';

const registerSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  address: z.string().min(5, { message: 'Address must be at least 5 characters' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [emailChecking, setEmailChecking] = useState(false);
  const [emailExists, setEmailExists] = useState(false);
  const register = useAuthStore((state) => state.register);
  const { toast } = useToast();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      address: '',
      password: '',
    },
  });

  // Debounce email validation
  useEffect(() => {
    const email = form.watch('email');
    if (!email || !z.string().email().safeParse(email).success) {
      setEmailExists(false);
      return;
    }

    const handler = setTimeout(async () => {
      setEmailChecking(true);
      try {
        const { exists } = await authApi.checkEmail({ email });
        setEmailExists(exists);
        setEmailChecking(false);
      } catch (error) {
        setEmailChecking(false);
      }
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [form.watch('email')]);

  const onSubmit = async (data: RegisterFormData) => {
    // Check if email already exists before submitting
    if (emailExists) {
      toast({
        title: 'Error',
        description: 'This email is already registered. Please use a different email or login.',
        variant: 'destructive',
      });
      return;
    }

    console.log('Register form submit:', data);
    setIsLoading(true);
    try {
      // Pass 'user' as the default role
      await register(data.name, data.email, data.address, data.password, 'user');
      console.log('Register form success');
      toast({
        title: 'Success',
        description: 'Account created successfully. Redirecting to login...',
      });
      // Add a small delay before redirecting to show the success message
      setTimeout(() => {
        window.location.assign('/login?registered=true');
      }, 1500);
    } catch (error: any) {
      console.error('Registration error:', error);
      
      // Extract more detailed error information
      let errorMessage = 'Failed to create account';
      
      if (error.response) {
        // Server responded with error status
        console.log('Error response:', error.response);
        if (error.response.data?.message) {
          errorMessage = error.response.data.message;
          // Handle the specific "Email already registered" error
          if (errorMessage === 'Email already registered') {
            errorMessage = 'Email already registered. Please use a different email or try logging in.';
            // Set email exists state to show warning
            setEmailExists(true);
          }
        } else if (error.response.data?.errors) {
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
        } else if (error.response.status === 400) {
          errorMessage = 'Invalid input data. Please check your information.';
        } else if (error.response.status === 409) {
          errorMessage = 'Email already registered. Please use a different email.';
        } else if (error.response.status >= 500) {
          errorMessage = 'Server error. Please try again later.';
        }
      } else if (error.request) {
        // Network error
        errorMessage = 'Network error. Please check your connection and try again.';
      } else if (error.message) {
        // Other errors
        errorMessage = error.message;
      }
      
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      console.log('Register form finished');
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="John Doe" 
                        {...field}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-xs mt-1" />
                  </FormItem>
                )}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input 
                          placeholder="email@example.com" 
                          {...field}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                        {emailChecking && (
                          <div className="absolute right-3 top-3">
                            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        )}
                      </div>
                    </FormControl>
                    {emailExists && (
                      <div className="text-yellow-600 text-xs mt-1">
                        This email is already registered. Please use a different email or <a href="/login" className="underline">login</a>.
                      </div>
                    )}
                    <FormMessage className="text-red-500 text-xs mt-1" />
                  </FormItem>
                )}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Address
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter your full address" 
                        {...field}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-xs mt-1" />
                  </FormItem>
                )}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.3 }}
            >
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Password
                    </FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        {...field}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-xs mt-1" />
                  </FormItem>
                )}
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.3 }}
            className="pt-4"
          >
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
              disabled={isLoading}
            >
              {isLoading ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-center"
                >
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Creating account...
                </motion.div>
              ) : (
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Create Account
                </motion.span>
              )}
            </Button>
          </motion.div>
        </form>
      </Form>
    </motion.div>
  );
}