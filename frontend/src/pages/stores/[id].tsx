import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { storeApi, type Store } from '@/api/storeApi';
import { ratingApi, type Rating } from '@/api/ratingApi';
import { useToast } from '@/hooks/useToast';
import { Layout } from '@/components/layout/Layout';
import { StoreCard } from '@/components/stores/StoreCard';
import { RatingForm } from '@/components/stores/RatingForm';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function StoreDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [userRating, setUserRating] = useState<Rating | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      fetchStore();
    }
  }, [id]);

  const fetchStore = async () => {
    try {
      if (typeof id === 'string') {
        const storeData = await storeApi.getStoreById(id);
        setStore(storeData);
        
        // Fetch user's rating for this store
        try {
          const userRatings = await ratingApi.getUserRatings();
          const ratingForThisStore = userRatings.find(rating => rating.storeId === id);
          setUserRating(ratingForThisStore || null);
        } catch (ratingError) {
          // If we can't fetch ratings, that's okay
          console.error('Failed to fetch user ratings:', ratingError);
        }
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to fetch store details',
        variant: 'destructive',
      });
      router.push('/stores');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    // Implement edit functionality
    toast({
      title: 'Info',
      description: 'Edit functionality would be implemented here',
    });
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this store?')) {
      try {
        await storeApi.deleteStore(id as string);
        toast({
          title: 'Success',
          description: 'Store deleted successfully',
        });
        router.push('/stores');
      } catch (error: any) {
        toast({
          title: 'Error',
          description: error.response?.data?.message || 'Failed to delete store',
          variant: 'destructive',
        });
      }
    }
  };

  const handleRatingSubmit = () => {
    setShowRatingForm(false);
    // Refresh the store data and user's rating
    fetchStore();
  };

  if (loading) {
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center items-center h-64"
          >
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </motion.div>
        </Layout>
      </AuthWrapper>
    );
  }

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
        >
          <div className="flex justify-between items-center mb-6">
            <motion.h1 
              className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Store Details
            </motion.h1>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button 
                className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => router.push('/stores')}
              >
                Back to Stores
              </button>
            </motion.div>
          </div>
          
          {store && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 rounded-xl shadow-xl p-6 border-0">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <motion.h2 
                      className="text-2xl font-bold text-indigo-600 dark:text-indigo-400"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      {store.name}
                    </motion.h2>
                    <motion.p 
                      className="text-gray-600 dark:text-gray-300 mt-1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                    >
                      {store.address}
                    </motion.p>
                  </div>
                  <motion.div 
                    className="flex space-x-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >
                    <Button 
                      variant="outline" 
                      onClick={handleEdit}
                      className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                    >
                      Edit
                    </Button>
                    <Button 
                      variant="destructive" 
                      onClick={handleDelete}
                      className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                    >
                      Delete
                    </Button>
                  </motion.div>
                </div>
                
                {store.email && (
                  <motion.div 
                    className="mb-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                  >
                    <span className="font-medium text-gray-700 dark:text-gray-300">Email:</span> 
                    <span className="ml-2 text-indigo-600 dark:text-indigo-400">{store.email}</span>
                  </motion.div>
                )}
                
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <div className="bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Average Rating:</span>
                    <div className={`text-xl font-bold ${
                      store.averageRating && store.averageRating >= 4 
                        ? 'text-green-600 dark:text-green-400' 
                        : store.averageRating && store.averageRating >= 3 
                          ? 'text-yellow-600 dark:text-yellow-400' 
                          : 'text-red-600 dark:text-red-400'
                    }`}>
                      {store.averageRating ? store.averageRating.toFixed(1) : 'N/A'}
                    </div>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Created:</span>
                    <div className="text-lg font-semibold text-purple-600 dark:text-purple-400">
                      {new Date(store.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="bg-pink-50 dark:bg-pink-900/30 p-4 rounded-lg">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Last Updated:</span>
                    <div className="text-lg font-semibold text-pink-600 dark:text-pink-400">
                      {new Date(store.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      onClick={() => setShowRatingForm(true)}
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                    >
                      {userRating ? 'Update Your Rating' : 'Rate this Store'}
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      onClick={() => router.push(`/stores/${id}/ratings`)}
                      className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                    >
                      View Ratings
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
              
              {showRatingForm && id && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-6 p-6 bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 rounded-xl shadow-xl border-0"
                >
                  <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {userRating ? 'Update Your Rating' : 'Submit Rating'}
                  </h2>
                  <RatingForm 
                    storeId={id as string} 
                    existingRating={userRating?.ratingValue}
                    onSubmit={handleRatingSubmit} 
                    onCancel={() => setShowRatingForm(false)} 
                  />
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>
      </Layout>
    </AuthWrapper>
  );
}