import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  address: z.string().min(3),
  password: z.string().min(8),
  role: z.enum(["admin", "user", "owner"]).optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const updatePasswordSchema = z.object({
  currentPassword: z.string().min(8),
  newPassword: z.string().min(8),
});

export const addUserSchema = signupSchema;

export const updateUserSchema = signupSchema.partial().extend({
  id: z.string().uuid(),
});

export const addStoreSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().nullable(),
  address: z.string().min(3),
  ownerId: z.string().uuid(),
});

export const listQuerySchema = z.object({
  q: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});

export const ratingSchema = z.object({
  storeId: z.string().uuid(),
  ratingValue: z.number().int().min(1).max(5),
});
