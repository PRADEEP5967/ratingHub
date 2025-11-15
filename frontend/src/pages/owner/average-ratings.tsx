import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useAuthStore } from '@/store/authStore';
import { ownerApi, type AverageRating } from '@/api/ownerApi';
import { useToast } from '@/hooks/useToast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function OwnerAverageRatings() {
  const [averageRatings, setAverageRatings] = useState<AverageRating[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { toast } = useToast();
  const { user } = useAuthStore();
  const router = useRouter();

  // Check if user is owner
  useEffect(() => {
    if (user && user.role !== 'owner') {
      router.push('/');
    }
  }, [user, router]);

  useEffect(() => {
    if (user && user.role === 'owner') {
      fetchAverageRatings();
    }
  }, [user]);

  const fetchAverageRatings = async () => {
    try {
      const response = await ownerApi.getAverageRatings();
      setAverageRatings(response.items);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch average ratings',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <AuthWrapper requireAuth requireRole="owner">
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Average Ratings</h1>
          </div>
          <div>Loading...</div>
        </Layout>
      </AuthWrapper>
    );
  }

  if (user.role !== 'owner') {
    return (
      <AuthWrapper requireAuth requireRole="owner">
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Access Denied</h1>
          </div>
          <div>You don't have permission to access this page.</div>
        </Layout>
      </AuthWrapper>
    );
  }

  if (loading) {
    return (
      <AuthWrapper requireAuth requireRole="owner">
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Average Ratings</h1>
          </div>
          <div>Loading...</div>
        </Layout>
      </AuthWrapper>
    );
  }

  return (
    <AuthWrapper requireAuth requireRole="owner">
      <Layout>
        {/* Animated Background */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob dark:bg-green-900"></div>
            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000 dark:bg-teal-900"></div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-between items-center mb-6">
            <motion.h1 
              className="text-3xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Average Ratings
            </motion.h1>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/owner/dashboard">
                <Button variant="outline" className="border-teal-500 text-teal-600 hover:bg-teal-50 dark:border-teal-400 dark:text-teal-400 dark:hover:bg-teal-900/30">
                  Back to Dashboard
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div 
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Input
              placeholder="Search stores..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-sm bg-white/80 backdrop-blur-sm border-0 shadow-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg dark:bg-gray-800/80">
              <CardHeader>
                <CardTitle className="text-teal-600 dark:text-teal-400">Average Ratings</CardTitle>
                <CardDescription>Average ratings for your stores</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Store</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Average Rating</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Total Ratings</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Rating Visualization</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                      {averageRatings
                        .filter(item => 
                          item.storeName.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((item) => (
                          <motion.tr 
                            key={item.storeId}
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="hover:bg-gray-50 dark:hover:bg-gray-700"
                          >
                            <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">{item.storeName}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <span className="mr-2 font-bold text-amber-600 dark:text-amber-400">{item.averageRating.toFixed(2)}</span>
                                <div className="flex">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <svg
                                      key={star}
                                      className={`w-5 h-5 ${star <= Math.round(item.averageRating) ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}`}
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                  ))}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">
                              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium dark:bg-blue-900/30 dark:text-blue-300">
                                {item.ratingsCount}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                <motion.div 
                                  className="bg-gradient-to-r from-amber-400 to-amber-600 h-2 rounded-full" 
                                  style={{ width: `${(item.averageRating / 5) * 100}%` }}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(item.averageRating / 5) * 100}%` }}
                                  transition={{ delay: 0.5, duration: 1, type: "spring" }}
                                ></motion.div>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </Layout>
    </AuthWrapper>
  );
}