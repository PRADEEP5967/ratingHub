import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AuthWrapper } from '@/components/auth/AuthWrapper';
import { useAuthStore } from '@/store/authStore';
import { adminApi, type AdminUser } from '@/api/adminApi';
import { useToast } from '@/hooks/useToast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function AdminUserDetail() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({
    name: '',
    email: '',
    address: '',
    role: 'user' as 'admin' | 'user' | 'owner'
  });
  const { toast } = useToast();
  const { user: currentUser } = useAuthStore();
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if (id && typeof id === 'string') {
      fetchUser(id);
    }
  }, [id]);

  const fetchUser = async (userId: string) => {
    try {
      const userData = await adminApi.getUserById(userId);
      setUser(userData);
      setEditedUser({
        name: userData.name,
        email: userData.email,
        address: userData.address,
        role: userData.role as 'admin' | 'user' | 'owner'
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch user',
        variant: 'destructive',
      });
      router.push('/admin/users');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async () => {
    try {
      if (!id || typeof id !== 'string') return;
      
      const updatedUser = await adminApi.updateUser(id, editedUser);
      setUser(updatedUser);
      setIsEditing(false);
      
      toast({
        title: 'Success',
        description: 'User updated successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update user',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteUser = async () => {
    try {
      if (!id || typeof id !== 'string') return;
      
      await adminApi.deleteUser(id);
      
      toast({
        title: 'Success',
        description: 'User deleted successfully',
      });
      
      router.push('/admin/users');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete user',
        variant: 'destructive',
      });
    }
  };

  if (!currentUser) {
    return (
      <AuthWrapper requireAuth requireRole="admin">
        <Layout>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">User Details</h1>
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
            <h1 className="text-2xl font-bold">User Details</h1>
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
          <h1 className="text-2xl font-bold">User Details</h1>
          <Link href="/admin/users">
            <Button variant="outline">Back to Users</Button>
          </Link>
        </div>

        {user && (
          <Card>
            <CardHeader>
              <CardTitle>User Information</CardTitle>
              <CardDescription>Details for {user.name}</CardDescription>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={editedUser.name}
                        onChange={(e) => setEditedUser({...editedUser, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={editedUser.email}
                        onChange={(e) => setEditedUser({...editedUser, email: e.target.value})}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={editedUser.address}
                        onChange={(e) => setEditedUser({...editedUser, address: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="role">Role</Label>
                      <select
                        id="role"
                        value={editedUser.role}
                        onChange={(e) => setEditedUser({...editedUser, role: e.target.value as any})}
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                      >
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                        <option value="owner">Owner</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleUpdateUser}>Save Changes</Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Name</Label>
                      <p className="text-lg">{user.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Email</Label>
                      <p className="text-lg">{user.email}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Address</Label>
                      <p className="text-lg">{user.address}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Role</Label>
                      <p className="text-lg">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {user.role}
                        </span>
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Created At</Label>
                      <p className="text-lg">{new Date(user.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">User ID</Label>
                      <p className="text-lg text-sm font-mono">{user.id}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button onClick={() => setIsEditing(true)}>Edit User</Button>
                    <Button variant="destructive" onClick={handleDeleteUser}>Delete User</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </Layout>
    </AuthWrapper>
  );
}