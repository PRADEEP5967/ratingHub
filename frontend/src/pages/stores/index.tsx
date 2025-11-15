import { Layout } from '@/components/layout/Layout';
import { StoreList } from '@/components/stores/StoreList';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useRouter } from 'next/router';

export default function StoresPage() {
  const router = useRouter();
  
  return (
    <AuthWrapper requireAuth>
      <Layout>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">All Stores</h1>
          <div className="flex gap-2">
            <button 
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              onClick={() => router.push('/stores/search')}
            >
              Search Stores
            </button>
            <button 
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={() => router.push('/stores/new')}
            >
              Add Store
            </button>
          </div>
        </div>
        <StoreList />
      </Layout>
    </AuthWrapper>
  );
}