import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
});

export const registerSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  address: z.string().min(3, { message: 'Address must be at least 3 characters' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
});

export const storeSchema = z.object({
  name: z.string().min(2, { message: 'Store name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }).optional(),
  address: z.string().min(3, { message: 'Address must be at least 3 characters' }),
});

export const ratingSchema = z.object({
  storeId: z.string().uuid(),
  ratingValue: z.number().int().min(1).max(5),
});