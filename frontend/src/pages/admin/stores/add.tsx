import { useRouter } from 'next/router';
import { Layout } from '@/components/layout/Layout';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useToast } from '@/hooks/useToast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { StoreFormWithRating } from '@/components/stores/StoreFormWithRating';

export default function AddStorePage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleAddStore = async (data: any) => {
    toast({
      title: 'Success',
      description: 'Store added successfully',
    });
    
    router.push('/admin/stores');
  };

  return (
    <AuthWrapper requireAuth requireRole="admin">
      <Layout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-between items-center mb-6">
            <motion.h1 
              className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Add Store
            </motion.h1>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                onClick={() => router.push('/admin/stores')}
                className="border-blue-500 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/30"
              >
                Back to Stores
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <Card className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm border-0 shadow-xl dark:bg-gray-800/80">
          <CardHeader>
            <CardTitle>Add Store</CardTitle>
            <CardDescription>Create a new store</CardDescription>
          </CardHeader>
          <CardContent>
            <StoreFormWithRating onSubmit={handleAddStore} />
          </CardContent>
        </Card>
      </Layout>
    </AuthWrapper>
  );
}