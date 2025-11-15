import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { Prisma } from "@prisma/client";
import { addStoreSchema, addUserSchema, listQuerySchema, updateUserSchema } from "../validation/schemas";
import { hashPassword } from "../utils/password";
import { getPagination, getSort } from "../utils/pagination";

export async function addUser(req: Request, res: Response) {
  const parsed = addUserSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  const { name, email, address, password, role } = parsed.data;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(400).json({ message: "Email already exists" });
  const hashed = await hashPassword(password);
  const user = await prisma.user.create({ data: { name, email, address, password: hashed, role: (role || "user") as any } });
  return res.status(201).json({ id: user.id, name: user.name, email: user.email, address: user.address, role: user.role });
}

export async function addStore(req: Request, res: Response) {
  const parsed = addStoreSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  const { name, email, address, ownerId } = parsed.data;
  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner || owner.role !== "owner") return res.status(400).json({ message: "ownerId must be a valid owner" });
  const store = await prisma.store.create({ data: { name, email: email || null, address, ownerId } });
  return res.status(201).json(store);
}

export async function dashboardStats(_req: Request, res: Response) {
  const [users, stores, ratings, avg] = await Promise.all([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count(),
    prisma.rating.aggregate({ _avg: { ratingValue: true } }),
  ]);
  return res.json({ users, stores, ratings, averageRating: avg._avg.ratingValue || 0 });
}

export async function listUsers(req: Request, res: Response) {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ message: "Invalid query", errors: parsed.error.flatten() });
  const { q, sortBy, sortOrder, page, pageSize } = parsed.data;
  const { skip, take } = getPagination({ page, pageSize });
  const where: Prisma.UserWhereInput | undefined = q
    ? {
        OR: [
          { name: { contains: q, mode: Prisma.QueryMode.insensitive } },
          { email: { contains: q, mode: Prisma.QueryMode.insensitive } },
          { address: { contains: q, mode: Prisma.QueryMode.insensitive } },
        ],
      }
    : undefined;
  const orderBy = getSort(sortBy, sortOrder);
  const [items, total] = await Promise.all([
    prisma.user.findMany({ where, skip, take, orderBy, select: { id: true, name: true, email: true, address: true, role: true, createdAt: true } }),
    prisma.user.count({ where }),
  ]);
  return res.json({ items, total, page: page || 1, pageSize: pageSize || 10 });
}

export async function listStores(req: Request, res: Response) {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ message: "Invalid query", errors: parsed.error.flatten() });
  const { q, sortBy, sortOrder, page, pageSize } = parsed.data;
  const { skip, take } = getPagination({ page, pageSize });
  const where: Prisma.StoreWhereInput | undefined = q
    ? {
        OR: [
          { name: { contains: q, mode: Prisma.QueryMode.insensitive } },
          { email: { contains: q, mode: Prisma.QueryMode.insensitive } },
          { address: { contains: q, mode: Prisma.QueryMode.insensitive } },
        ],
      }
    : undefined;
  const orderBy = getSort(sortBy, sortOrder);
  const [items, total] = await Promise.all([
    prisma.store.findMany({
      where,
      skip,
      take,
      orderBy,
      include: {
        _count: { select: { ratings: true } },
        ratings: { select: { ratingValue: true } },
      },
    }),
    prisma.store.count({ where }),
  ]);
  const mapped = (items as any[]).map((s) => {
    const avg = s.ratings.length
      ? s.ratings.reduce((a: number, r: { ratingValue: number }) => a + r.ratingValue, 0) / s.ratings.length
      : 0;
    const { ratings, ...rest } = s as any;
    return { ...rest, averageRating: Number(avg.toFixed(2)) };
  });
  return res.json({ items: mapped, total, page: page || 1, pageSize: pageSize || 10 });
}

export async function getUserById(req: Request, res: Response) {
  const { id } = req.params;
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, address: true, role: true, createdAt: true },
  });
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json(user);
}

export async function updateUser(req: Request, res: Response) {
  const { id } = req.params;
  
  const parsed = updateUserSchema.safeParse({ id, ...req.body });
  if (!parsed.success) return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  
  const { name, email, address, role } = parsed.data;
  
  // Check if user exists
  const existingUser = await prisma.user.findUnique({ where: { id } });
  if (!existingUser) return res.status(404).json({ message: "User not found" });
  
  // If email is being updated, check if it's already taken
  if (email && email !== existingUser.email) {
    const emailExists = await prisma.user.findUnique({ where: { email } });
    if (emailExists) return res.status(400).json({ message: "Email already exists" });
  }
  
  const updatedUser = await prisma.user.update({
    where: { id },
    data: { name, email, address, role },
    select: { id: true, name: true, email: true, address: true, role: true, createdAt: true },
  });
  
  return res.json(updatedUser);
}

export async function deleteStore(req: Request, res: Response) {
  const { id } = req.params;
  
  // Check if store exists
  const existingStore = await prisma.store.findUnique({ where: { id } });
  if (!existingStore) return res.status(404).json({ message: "Store not found" });
  
  await prisma.store.delete({ where: { id } });
  return res.json({ message: "Store deleted successfully" });
}

export async function getStoreById(req: Request, res: Response) {
  const { id } = req.params;
  
  const store = await prisma.store.findUnique({
    where: { id },
    include: {
      _count: { select: { ratings: true } },
      ratings: { select: { ratingValue: true } },
      owner: { select: { id: true, name: true, email: true } }
    },
  });
  
  if (!store) return res.status(404).json({ message: "Store not found" });
  
  // Calculate average rating
  const avg = store.ratings.length
    ? store.ratings.reduce((a: number, r: { ratingValue: number }) => a + r.ratingValue, 0) / store.ratings.length
    : 0;
  
  const { ratings, ...rest } = store as any;
  const storeWithAvg = { ...rest, averageRating: Number(avg.toFixed(2)) };
  
  return res.json(storeWithAvg);
}

export async function deleteUser(req: Request, res: Response) {
  const { id } = req.params;
  
  // Check if user exists
  const existingUser = await prisma.user.findUnique({ where: { id } });
  if (!existingUser) return res.status(404).json({ message: "User not found" });
  
  // Prevent deleting the admin user
  if (existingUser.role === "admin") {
    return res.status(400).json({ message: "Cannot delete admin user" });
  }
  
  await prisma.user.delete({ where: { id } });
  return res.json({ message: "User deleted successfully" });
}
