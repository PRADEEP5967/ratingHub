import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { Prisma } from "@prisma/client";
import { listQuerySchema, ratingSchema } from "../validation/schemas";
import { AuthRequest } from "../middleware/auth";
import { getPagination, getSort } from "../utils/pagination";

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
      include: { ratings: { select: { ratingValue: true } } },
    }),
    prisma.store.count({ where }),
  ]);
  const mapped = (items as any[]).map((s) => {
    const avg = s.ratings.length ? s.ratings.reduce((a: number, r: { ratingValue: number }) => a + r.ratingValue, 0) / s.ratings.length : 0;
    const { ratings, ...rest } = s as any;
    return { ...rest, averageRating: Number(avg.toFixed(2)) };
  });
  return res.json({ items: mapped, total, page: page || 1, pageSize: pageSize || 10 });
}

export async function searchStores(req: Request, res: Response) {
  return listStores(req, res);
}

export async function submitRating(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  const parsed = ratingSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  const { storeId, ratingValue } = parsed.data;
  const store = await prisma.store.findUnique({ where: { id: storeId } });
  if (!store) return res.status(404).json({ message: "Store not found" });
  const rating = await prisma.rating.create({ data: { userId: req.user.id, storeId, ratingValue } });
  return res.status(201).json(rating);
}

export async function updateRating(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  const storeId = req.params.storeId;
  const parsed = ratingSchema.safeParse({ ...req.body, storeId });
  if (!parsed.success) return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  const { ratingValue } = parsed.data;
  const existing = await prisma.rating.findUnique({ where: { userId_storeId: { userId: req.user.id, storeId } } });
  if (!existing) return res.status(404).json({ message: "Rating not found" });
  const updated = await prisma.rating.update({ where: { userId_storeId: { userId: req.user.id, storeId } }, data: { ratingValue } });
  return res.json(updated);
}

export async function getStoreById(req: Request, res: Response) {
  const { id } = req.params;
  const store = await prisma.store.findUnique({
    where: { id },
    include: { ratings: { select: { ratingValue: true } } },
  });
  if (!store) return res.status(404).json({ message: "Store not found" });
  
  const avg = store.ratings.length 
    ? store.ratings.reduce((a: number, r: { ratingValue: number }) => a + r.ratingValue, 0) / store.ratings.length 
    : 0;
  
  const { ratings, ...rest } = store as any;
  const storeWithRating = { ...rest, averageRating: Number(avg.toFixed(2)) };
  
  return res.json(storeWithRating);
}

export async function getStoreRatings(req: Request, res: Response) {
  const { storeId } = req.params;
  const store = await prisma.store.findUnique({ where: { id: storeId } });
  if (!store) return res.status(404).json({ message: "Store not found" });
  
  const ratings = await prisma.rating.findMany({
    where: { storeId },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  
  return res.json(ratings);
}

export async function getUserRatings(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  
  const ratings = await prisma.rating.findMany({
    where: { userId: req.user.id },
    include: { store: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  
  return res.json(ratings);
}
