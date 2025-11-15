import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useAuthStore } from '@/store/authStore';
import { ownerApi, OwnerStore } from '@/api/ownerApi';
import { useToast } from '@/hooks/useToast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/router';
import { StoreFormWithRating } from '@/components/stores/StoreFormWithRating';
import { motion } from 'framer-motion';

export default function OwnerStores() {
  const [stores, setStores] = useState<OwnerStore[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isAddStoreOpen, setIsAddStoreOpen] = useState(false);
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
      fetchStores();
    }
  }, [user]);

  const fetchStores = async () => {
    try {
      const response = await ownerApi.getStores();
      setStores(response.items);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch stores',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddStore = async (data?: { name: string; email?: string; address: string }) => {
    try {
      if (!data) return;
      await ownerApi.addStore(data);
      
      toast({
        title: 'Success',
        description: 'Store added successfully',
      });
      
      setIsAddStoreOpen(false);
      fetchStores();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to add store',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteStore = async (id: string) => {
    try {
      await ownerApi.deleteStore(id);
      
      toast({
        title: 'Success',
        description: 'Store deleted successfully',
      });
      
      fetchStores();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to delete store',
        variant: 'destructive',
      });
    }
  };

  if (!user) {
    return (
      <AuthWrapper requireAuth>
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">My Stores</h1>
          </div>
          <div>Loading...</div>
        </Layout>
      </AuthWrapper>
    );
  }

  if (user.role !== 'owner') {
    return (
      <AuthWrapper requireAuth>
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
      <AuthWrapper requireAuth>
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">My Stores</h1>
          </div>
          <div>Loading...</div>
        </Layout>
      </AuthWrapper>
    );
  }

  return (
    <AuthWrapper requireAuth>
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
              My Stores
            </motion.h1>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Dialog open={isAddStoreOpen} onOpenChange={setIsAddStoreOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700">
                    Add Store
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md bg-white/80 backdrop-blur-sm border-0 shadow-lg dark:bg-gray-800/80">
                  <DialogHeader>
                    <DialogTitle className="text-teal-600 dark:text-teal-400">Add New Store</DialogTitle>
                  </DialogHeader>
                  <StoreFormWithRating 
                    onSubmit={handleAddStore}
                  />
                </DialogContent>
              </Dialog>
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
            {stores.filter(store => 
              store.name.toLowerCase().includes(search.toLowerCase()) ||
              (store.email && store.email.toLowerCase().includes(search.toLowerCase())) ||
              store.address.toLowerCase().includes(search.toLowerCase())
            ).length === 0 ? (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg dark:bg-gray-800/80">
                <CardContent className="py-12 text-center">
                  <div className="text-gray-500 dark:text-gray-400">
                    {search ? 'No stores match your search.' : 'You haven\'t added any stores yet.'}
                  </div>
                  {!search && (
                    <Button 
                      className="mt-4 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700"
                      onClick={() => setIsAddStoreOpen(true)}
                    >
                      Add Your First Store
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg dark:bg-gray-800/80">
                <CardHeader>
                  <CardTitle className="text-teal-600 dark:text-teal-400">Stores</CardTitle>
                  <CardDescription>List of stores you own</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Email</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Address</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Ratings</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Avg Rating</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Created At</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                        {stores
                          .filter(store => 
                            store.name.toLowerCase().includes(search.toLowerCase()) ||
                            (store.email && store.email.toLowerCase().includes(search.toLowerCase())) ||
                            store.address.toLowerCase().includes(search.toLowerCase())
                          )
                          .map((store) => (
                            <motion.tr 
                              key={store.id}
                              whileHover={{ x: 5 }}
                              transition={{ type: "spring", stiffness: 300 }}
                              className="hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                              <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">{store.name}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-300">{store.email || 'N/A'}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-300">{store.address}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium dark:bg-blue-900/30 dark:text-blue-300">
                                  {store._count.ratings}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  store.averageRating && store.averageRating >= 4 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' 
                                    : store.averageRating && store.averageRating >= 3 
                                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' 
                                      : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                                }`}>
                                  {store.averageRating?.toFixed(2) || 'N/A'}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                {new Date(store.createdAt).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <motion.div
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Button 
                                    variant="destructive" 
                                    size="sm"
                                    onClick={() => handleDeleteStore(store.id)}
                                  >
                                    Delete
                                  </Button>
                                </motion.div>
                              </td>
                            </motion.tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </motion.div>
      </Layout>
    </AuthWrapper>
  );
}