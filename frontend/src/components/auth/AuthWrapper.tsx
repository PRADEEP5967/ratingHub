import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/router';

interface AuthWrapperProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRole?: 'admin' | 'owner' | 'user';
  redirectTo?: string;
}

export function AuthWrapper({ 
  children, 
  requireAuth = false, 
  requireRole,
  redirectTo = '/login' 
}: AuthWrapperProps) {
  const { isAuthenticated, checkAuth, user } = useAuthStore();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  // Only run redirect logic on the client side
  useEffect(() => {
    setIsClient(true);
    const checkUserAuth = async () => {
      const userData = await checkAuth();
      // If user is authenticated but this route doesn't require auth,
      // and they're on the login or register page, redirect them to appropriate dashboard
      if (!requireAuth && userData && 
          (router.pathname === '/login' || router.pathname === '/register')) {
        // Redirect based on user role
        if (userData.role === 'admin') {
          router.push('/admin/dashboard');
        } else if (userData.role === 'owner') {
          router.push('/owner/dashboard');
        } else {
          router.push('/');
        }
      }
    };
    checkUserAuth();
  }, [checkAuth, requireAuth, router.pathname]);

  // Handle routing based on authentication state
  useEffect(() => {
    // If router is not ready, don't do anything yet
    if (!router.isReady) return;

    // If authentication is required but user is not authenticated, redirect
    if (requireAuth && !isAuthenticated) {
      router.push(redirectTo);
      return;
    }
    
    // If role is required and user doesn't have the required role, redirect
    if (requireAuth && isAuthenticated && requireRole && user?.role !== requireRole) {
      // Redirect based on user role
      if (user?.role === 'admin') {
        router.push('/admin/dashboard');
      } else if (user?.role === 'owner') {
        router.push('/owner/dashboard');
      } else {
        router.push('/');
      }
    }
  }, [isAuthenticated, requireAuth, requireRole, redirectTo, router, user?.role, router.isReady, router.pathname]);

  // Show loading state while router is not ready or on server
  if (!isClient || !router.isReady) {
    return <div>Loading...</div>;
  }

  // If authentication is required but user is not authenticated, don't render children
  if (requireAuth && !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}