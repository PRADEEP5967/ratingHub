import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ratingApi, type SubmitRatingRequest } from '@/api/ratingApi';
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

const ratingSchema = z.object({
  ratingValue: z.number().min(1).max(5),
  storeId: z.string().uuid(),
});

type RatingFormData = z.infer<typeof ratingSchema>;

interface RatingFormProps {
  storeId: string;
  existingRating?: number;
  onSubmit: () => void;
  onCancel: () => void;
}

export function RatingForm({ storeId, existingRating, onSubmit, onCancel }: RatingFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<RatingFormData>({
    resolver: zodResolver(ratingSchema),
    defaultValues: {
      ratingValue: existingRating || 5,
      storeId: storeId,
    },
  });

  const handleSubmit = async (data: RatingFormData) => {
    setIsLoading(true);
    try {
      if (existingRating !== undefined) {
        // Update existing rating
        await ratingApi.updateRating(storeId, {
          ratingValue: data.ratingValue,
        });
        toast({
          title: 'Success',
          description: 'Rating updated successfully',
        });
      } else {
        // Submit new rating
        await ratingApi.submitRating({
          storeId: data.storeId,
          ratingValue: data.ratingValue,
        });
        toast({
          title: 'Success',
          description: 'Rating submitted successfully',
        });
      }
      onSubmit();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || (existingRating !== undefined ? 'Failed to update rating' : 'Failed to submit rating'),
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
                name="ratingValue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 dark:text-gray-300">Rating (1-5)</FormLabel>
                    <FormControl>
                      <div className="space-y-4">
                        <div className="flex justify-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <motion.button
                              key={star}
                              type="button"
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => form.setValue('ratingValue', star)}
                              className={`text-3xl ${star <= (form.watch('ratingValue') || 0) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                            >
                              ★
                            </motion.button>
                          ))}
                        </div>
                        <Input 
                          type="number" 
                          min="1" 
                          max="5" 
                          {...field} 
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          className="bg-white/50 border-indigo-200 focus:border-indigo-500 dark:bg-gray-700/50 dark:border-indigo-800 dark:focus:border-indigo-500 text-center"
                        />
                      </div>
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
                    onClick={onCancel}
                    className="border-indigo-500 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/30"
                  >
                    Cancel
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
                        {existingRating !== undefined ? 'Updating...' : 'Submitting...'}
                      </div>
                    ) : existingRating !== undefined ? 'Update Rating' : 'Submit Rating'}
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