import { Layout } from '@/components/layout/Layout';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  const { user } = useAuthStore();

  return (
    <AuthWrapper requireAuth>
      <Layout>
        {/* Animated Background */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob dark:bg-indigo-900"></div>
            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000 dark:bg-purple-900"></div>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <motion.h1 
            className="text-3xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Profile
          </motion.h1>
          
          {user && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.div 
                className="bg-white/80 backdrop-blur-sm shadow-xl rounded-xl p-6 border-0 dark:bg-gray-800/80"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <h2 className="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400">User Information</h2>
                <div className="space-y-6">
                  <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">Name</label>
                    <motion.p 
                      className="mt-1 text-xl font-medium text-gray-800 dark:text-gray-200"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      {user.name}
                    </motion.p>
                  </div>
                  <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">Email</label>
                    <motion.p 
                      className="mt-1 text-xl font-medium text-gray-800 dark:text-gray-200"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                    >
                      {user.email}
                    </motion.p>
                  </div>
                  <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">Address</label>
                    <motion.p 
                      className="mt-1 text-xl font-medium text-gray-800 dark:text-gray-200"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                    >
                      {user.address}
                    </motion.p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">Role</label>
                    <motion.p 
                      className="mt-1 text-xl font-medium text-indigo-600 dark:text-indigo-400"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                    >
                      {user.role}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white/80 backdrop-blur-sm shadow-xl rounded-xl p-6 mt-6 border-0 dark:bg-gray-800/80"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <h2 className="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400">Profile Actions</h2>
                <div className="space-y-4">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                      onClick={() => window.location.assign('/profile/ratings')}
                    >
                      View My Ratings
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                      onClick={() => window.location.assign('/profile/update-password')}
                    >
                      Update Password
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </Layout>
    </AuthWrapper>
  );
}