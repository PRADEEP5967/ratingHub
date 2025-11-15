import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useAuthStore } from '@/store/authStore';
import { adminApi, type AdminStore } from '@/api/adminApi';
import { useToast } from '@/hooks/useToast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function AdminStoreDetail() {
  const [store, setStore] = useState<AdminStore | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user: currentUser } = useAuthStore();
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if (id && typeof id === 'string') {
      fetchStore(id);
    }
  }, [id]);

  const fetchStore = async (storeId: string) => {
    try {
      const storeData = await adminApi.getStoreById(storeId);
      setStore(storeData);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch store',
        variant: 'destructive',
      });
      router.push('/admin/stores');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStore = async () => {
    try {
      if (!id || typeof id !== 'string') return;
      
      await adminApi.deleteStore(id);
      
      toast({
        title: 'Success',
        description: 'Store deleted successfully',
      });
      
      router.push('/admin/stores');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete store',
        variant: 'destructive',
      });
    }
  };

  if (!currentUser) {
    return (
      <AuthWrapper requireAuth requireRole="admin">
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Store Details</h1>
          </div>
          <div>Loading...</div>
        </Layout>
      </AuthWrapper>
    );
  }

  if (currentUser.role !== 'admin') {
    return (
      <AuthWrapper requireAuth requireRole="admin">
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
      <AuthWrapper requireAuth requireRole="admin">
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Store Details</h1>
          </div>
          <div>Loading...</div>
        </Layout>
      </AuthWrapper>
    );
  }

  return (
    <AuthWrapper requireAuth requireRole="admin">
      <Layout>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Store Details</h1>
          <Link href="/admin/stores">
            <Button variant="outline">Back to Stores</Button>
          </Link>
        </div>

        {store && (
          <Card>
            <CardHeader>
              <CardTitle>Store Information</CardTitle>
              <CardDescription>Details for {store.name}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Store Name</label>
                    <p className="text-lg">{store.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email</label>
                    <p className="text-lg">{store.email || 'N/A'}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-500">Address</label>
                    <p className="text-lg">{store.address}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Owner</label>
                    <p className="text-lg">{store.owner?.name || store.ownerId}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Owner Email</label>
                    <p className="text-lg">{store.owner?.email || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Total Ratings</label>
                    <p className="text-lg">{store._count.ratings}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Average Rating</label>
                    <p className="text-lg">{store.averageRating?.toFixed(2) || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Created At</label>
                    <p className="text-lg">{new Date(store.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button variant="destructive" onClick={handleDeleteStore}>Delete Store</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </Layout>
    </AuthWrapper>
  );
}