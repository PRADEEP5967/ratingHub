import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { type Store } from '@/api/storeApi';
import { adminApi } from '@/api/adminApi';
import { ownerApi } from '@/api/ownerApi';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const storeSchema = z.object({
  name: z.string().min(2, { message: 'Store name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }).optional().or(z.literal('')),
  address: z.string().min(3, { message: 'Address must be at least 3 characters' }),
});

type StoreFormData = z.infer<typeof storeSchema>;

interface StoreFormWithRatingProps {
  store?: Store;
  onSubmit: (data?: StoreFormData) => void;
}

export function StoreFormWithRating({ store, onSubmit }: StoreFormWithRatingProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuthStore();
  const { toast } = useToast();

  const form = useForm<StoreFormData>({
    resolver: zodResolver(storeSchema),
    defaultValues: {
      name: store?.name || '',
      email: store?.email || '',
      address: store?.address || '',
    },
  });

  const handleSubmit = async (data: StoreFormData) => {
    setIsLoading(true);
    try {
      if (store) {
        // Update existing store - this is not used in owner context
        toast({
          title: 'Error',
          description: 'Store update is not supported in this context',
          variant: 'destructive',
        });
      } else {
        // Create new store
        if (!user) {
          throw new Error('User not authenticated');
        }
        
        // Ensure email is properly handled (undefined if empty string)
        const cleanedData = {
          name: data.name,
          address: data.address,
          email: data.email || undefined,
        };
        
        // Use appropriate API based on user role
        if (user.role === 'owner') {
          await ownerApi.addStore(cleanedData);
        } else {
          // Admin can create stores for any owner
          await adminApi.addStore({
            ...cleanedData,
            ownerId: user.id,
          });
        }
        
        toast({
          title: 'Success',
          description: 'Store created successfully',
        });
      }
      onSubmit(data);
    } catch (error: any) {
      console.error('Store creation error:', error);
      toast({
        title: 'Error',
        description: error.response?.data?.message || error.message || `Failed to create store`,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl dark:bg-gray-800/80">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 dark:text-gray-300">Store Name *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter store name" 
                        {...field} 
                        className="bg-white/50 border-indigo-200 focus:border-indigo-500 dark:bg-gray-700/50 dark:border-indigo-800 dark:focus:border-indigo-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 dark:text-gray-300">Email (Optional)</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="store@example.com" 
                        {...field} 
                        value={field.value || ''} // Handle undefined values
                        onChange={(e) => field.onChange(e.target.value || '')}
                        className="bg-white/50 border-indigo-200 focus:border-indigo-500 dark:bg-gray-700/50 dark:border-indigo-800 dark:focus:border-indigo-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 dark:text-gray-300">Address *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter store address" 
                        {...field} 
                        className="bg-white/50 border-indigo-200 focus:border-indigo-500 dark:bg-gray-700/50 dark:border-indigo-800 dark:focus:border-indigo-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end space-x-3 pt-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => form.reset()}
                    className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                  >
                    Reset
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Creating...
                      </div>
                    ) : 'Create Store'}
                  </Button>
                </motion.div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  );
}