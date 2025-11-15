import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LoginForm } from '@/components/auth/LoginForm';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useToast } from '@/hooks/useToast';
import { useRouter } from 'next/router';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  useEffect(() => {
    setIsClient(true);
    
    // Check if user just registered
    const urlParams = new URLSearchParams(window.location.search);
    const registered = urlParams.get('registered');
    if (registered === 'true') {
      toast({
        title: 'Registration Successful',
        description: 'Your account has been created. Please login with your credentials.',
        variant: 'default',
      });
    }
  }, []);

  const handleQuickLogin = async (email: string, password: string, role: string) => {
    try {
      const user = await login(email, password);
      toast({
        title: 'Success',
        description: `Logged in as ${role}`,
      });
      
      // Redirect based on user role
      setTimeout(() => {
        if (user.role === 'admin') {
          router.push('/admin/dashboard');
        } else if (user.role === 'owner') {
          router.push('/owner/dashboard');
        } else {
          router.push('/');
        }
      }, 1000);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Login failed',
        variant: 'destructive',
      });
    }
  };

  // Render nothing on the server to avoid hydration mismatch
  if (!isClient) {
    return (
      <AuthWrapper requireAuth={false}>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4 py-12 sm:px-6 lg:px-8">
          <div className="w-full max-w-md">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 sm:p-10">
              <div className="text-center mb-8">
                <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Sign in to your account
                </p>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Don't have an account?{' '}
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    Register here
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </AuthWrapper>
    );
  }

  return (
    <AuthWrapper requireAuth={false}>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4 py-12 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 sm:p-10 transition-all duration-300 hover:shadow-2xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="text-center mb-8"
            >
              <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome Back
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Sign in to your account
              </p>
            </motion.div>
            
            <LoginForm />
            
            {/* Quick Login Buttons for Testing */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.3 }}
              className="mt-6 space-y-3"
            >
              <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                Quick Login for Testing
              </p>
              <div className="grid grid-cols-1 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickLogin('admin@example.com', 'Admin@12345', 'Admin')}
                  className="w-full text-xs"
                >
                  Login as Admin
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickLogin('owner@example.com', 'Owner@12345', 'Owner')}
                  className="w-full text-xs"
                >
                  Login as Owner
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickLogin('user@example.com', 'User@12345', 'User')}
                  className="w-full text-xs"
                >
                  Login as User
                </Button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="mt-8 text-center"
            >
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Don't have an account?{' '}
                <button 
                  className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
                  onClick={() => router.push('/register')}
                >
                  Register here
                </button>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AuthWrapper>
  );
}