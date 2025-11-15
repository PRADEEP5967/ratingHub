import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Navigation() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      setIsMenuOpen(false);
    };
    
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router]);

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200/50 dark:bg-gray-900/90 dark:border-gray-800/50' 
          : 'bg-white/80 backdrop-blur-sm border-b border-gray-200/30 dark:bg-gray-900/80 dark:border-gray-800/30'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <motion.div 
              className="flex-shrink-0 flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Store Rating App
              </span>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden sm:ml-10 sm:flex sm:space-x-1 items-center">
              <NavItem href="/" isActive={router.pathname === '/'}>Home</NavItem>
              
              {user && (
                <>
                  <NavItem href="/stores" isActive={router.pathname === '/stores'}>Stores</NavItem>
                  <NavItem href="/profile" isActive={router.pathname === '/profile'}>Profile</NavItem>
                  <NavItem href="/profile/ratings" isActive={router.pathname === '/profile/ratings'}>My Ratings</NavItem>
                </>
              )}
              
              {user?.role === 'admin' && (
                <>
                  <NavItem href="/admin/dashboard" isActive={router.pathname === '/admin/dashboard'}>Admin Dashboard</NavItem>
                  <NavItem href="/admin/users" isActive={router.pathname === '/admin/users'}>Admin Users</NavItem>
                  <NavItem href="/admin/stores" isActive={router.pathname === '/admin/stores'}>Admin Stores</NavItem>
                </>
              )}
              
              {user?.role === 'owner' && (
                <>
                  <NavItem href="/owner/dashboard" isActive={router.pathname === '/owner/dashboard'}>Owner Dashboard</NavItem>
                  <NavItem href="/owner/stores" isActive={router.pathname === '/owner/stores'}>My Stores</NavItem>
                  <NavItem href="/owner/ratings" isActive={router.pathname === '/owner/ratings'}>Store Ratings</NavItem>
                  <NavItem href="/owner/raters" isActive={router.pathname === '/owner/raters'}>Raters</NavItem>
                  <NavItem href="/owner/average-ratings" isActive={router.pathname === '/owner/average-ratings'}>Average Ratings</NavItem>
                </>
              )}
            </div>
          </div>
          
          {/* Desktop User Menu */}
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            {user ? (
              <div className="flex items-center space-x-4">
                <motion.span 
                  className="text-sm text-gray-700 dark:text-gray-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Welcome, <span className="font-semibold">{user.name}</span>
                  <span className="ml-2 px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full dark:bg-indigo-900/30 dark:text-indigo-300">
                    {user.role}
                  </span>
                </motion.span>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    onClick={handleLogout} 
                    variant="outline"
                    className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                  >
                    Logout
                  </Button>
                </motion.div>
              </div>
            ) : (
              <div className="flex space-x-2">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/login">
                    <Button variant="outline" className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30">
                      Login
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/register">
                    <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                      Register
                    </Button>
                  </Link>
                </motion.div>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </motion.button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="sm:hidden bg-white border-t border-gray-200 dark:bg-gray-900 dark:border-gray-800"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pt-2 pb-3 space-y-1 px-4">
              <MobileNavItem href="/" isActive={router.pathname === '/'}>Home</MobileNavItem>
              
              {user && (
                <>
                  <MobileNavItem href="/stores" isActive={router.pathname === '/stores'}>Stores</MobileNavItem>
                  <MobileNavItem href="/profile" isActive={router.pathname === '/profile'}>Profile</MobileNavItem>
                  <MobileNavItem href="/profile/ratings" isActive={router.pathname === '/profile/ratings'}>My Ratings</MobileNavItem>
                  <MobileNavItem href="/profile/update-password" isActive={router.pathname === '/profile/update-password'}>Update Password</MobileNavItem>
                </>
              )}
              
              {user?.role === 'admin' && (
                <>
                  <div className="pt-4 pb-2 border-t border-gray-200 dark:border-gray-800">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Admin</span>
                  </div>
                  <MobileNavItem href="/admin/dashboard" isActive={router.pathname === '/admin/dashboard'}>Admin Dashboard</MobileNavItem>
                  <MobileNavItem href="/admin/users" isActive={router.pathname === '/admin/users'}>Admin Users</MobileNavItem>
                  <MobileNavItem href="/admin/stores" isActive={router.pathname === '/admin/stores'}>Admin Stores</MobileNavItem>
                </>
              )}
              
              {user?.role === 'owner' && (
                <>
                  <div className="pt-4 pb-2 border-t border-gray-200 dark:border-gray-800">
                    <span className="text-xs font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">Owner</span>
                  </div>
                  <MobileNavItem href="/owner/dashboard" isActive={router.pathname === '/owner/dashboard'}>Owner Dashboard</MobileNavItem>
                  <MobileNavItem href="/owner/stores" isActive={router.pathname === '/owner/stores'}>My Stores</MobileNavItem>
                  <MobileNavItem href="/owner/ratings" isActive={router.pathname === '/owner/ratings'}>Store Ratings</MobileNavItem>
                  <MobileNavItem href="/owner/raters" isActive={router.pathname === '/owner/raters'}>Raters</MobileNavItem>
                  <MobileNavItem href="/owner/average-ratings" isActive={router.pathname === '/owner/average-ratings'}>Average Ratings</MobileNavItem>
                </>
              )}
              
              <div className="pt-4 pb-3 border-t border-gray-200 dark:border-gray-800">
                {user ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div>
                        <div className="text-base font-medium text-gray-800 dark:text-white">{user.name}</div>
                        <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{user.email}</div>
                      </div>
                    </div>
                    <Button 
                      onClick={handleLogout} 
                      variant="outline"
                      size="sm"
                      className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex space-x-2">
                    <Link href="/login" className="w-full">
                      <Button variant="outline" className="w-full border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30">
                        Login
                      </Button>
                    </Link>
                    <Link href="/register" className="w-full">
                      <Button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                        Register
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// Desktop Navigation Item Component
const NavItem = ({ href, children, isActive }: { href: string; children: React.ReactNode; isActive: boolean }) => (
  <motion.div
    whileHover={{ y: -2 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <Link 
      href={href}
      className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'border-indigo-500 text-gray-900 dark:text-white'
          : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
      }`}
    >
      {children}
    </Link>
  </motion.div>
);

// Mobile Navigation Item Component
const MobileNavItem = ({ href, children, isActive }: { href: string; children: React.ReactNode; isActive: boolean }) => (
  <motion.div
    whileHover={{ x: 5 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <Link
      href={href}
      className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-indigo-50 border-indigo-500 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300'
          : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300'
      }`}
    >
      {children}
    </Link>
  </motion.div>
);