import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { storeApi, type Store } from '@/api/storeApi';
import { useToast } from '@/hooks/useToast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';

export function StoreList() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async (query?: string) => {
    try {
      const response = await storeApi.getAllStores(query);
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    fetchStores(searchQuery);
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.form 
        onSubmit={handleSearch} 
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Search stores..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-white/80 backdrop-blur-sm border-0 shadow-lg"
          />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              type="submit"
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
            >
              Search
            </Button>
          </motion.div>
        </div>
      </motion.form>
      
      <motion.div 
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {stores.map((store) => (
          <motion.div
            key={store.id}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <StoreCard store={store} onViewDetails={() => router.push(`/stores/${store.id}`)} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

interface StoreCardProps {
  store: Store;
  onViewDetails?: () => void;
}

function StoreCard({ store, onViewDetails }: StoreCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 dark:bg-gray-800/80">
        <CardHeader>
          <CardTitle className="text-indigo-600 dark:text-indigo-400">{store.name}</CardTitle>
          <CardDescription className="text-gray-500 dark:text-gray-400">{store.address}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {store.email && (
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <span className="font-medium">Email:</span> {store.email}
              </div>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="mr-2 text-gray-700 dark:text-gray-300">Rating:</span>
                <span className={`font-bold ${
                  store.averageRating && store.averageRating >= 4 
                    ? 'text-green-600 dark:text-green-400' 
                    : store.averageRating && store.averageRating >= 3 
                      ? 'text-yellow-600 dark:text-yellow-400' 
                      : 'text-red-600 dark:text-red-400'
                }`}>
                  {store.averageRating ? store.averageRating.toFixed(1) : 'N/A'}
                </span>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  onClick={onViewDetails}
                  className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                >
                  View Details
                </Button>
              </motion.div>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Created: {new Date(store.createdAt).toLocaleDateString()}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}