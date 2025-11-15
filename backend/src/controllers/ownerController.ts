import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { AuthRequest } from "../middleware/auth";
import { createStore, getStoresByOwner, deleteStore as deleteStoreService } from "../services/storeService";

export async function addStore(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  
  try {
    const store = await createStore(req.user.id, req.body);
    return res.status(201).json({ store });
  } catch (error: any) {
    console.error("Error creating store:", error);
    if (error.name === "ZodError") {
      return res.status(400).json({ message: "Validation failed", errors: error.errors });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function listStores(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  
  try {
    const stores = await prisma.store.findMany({
      where: { ownerId: req.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { ratings: true } },
        ratings: { select: { ratingValue: true } },
      },
    });
    
    const mapped = (stores as any[]).map((s) => {
      const avg = s.ratings.length
        ? s.ratings.reduce((a: number, r: { ratingValue: number }) => a + r.ratingValue, 0) / s.ratings.length
        : 0;
      const { ratings, ...rest } = s as any;
      return { ...rest, averageRating: Number(avg.toFixed(2)) };
    });
    
    return res.json({ items: mapped });
  } catch (error) {
    console.error("Error fetching stores:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteStore(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  
  const { id } = req.params;
  
  try {
    await deleteStoreService(req.user.id, id);
    return res.json({ message: "Store deleted successfully" });
  } catch (error: any) {
    if (error.message === "Store not found or unauthorized") {
      return res.status(404).json({ message: "Store not found or unauthorized" });
    }
    console.error("Error deleting store:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function viewRaters(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  // list users who rated the owner's stores
  const stores = await prisma.store.findMany({ where: { ownerId: req.user.id }, select: { id: true } });
  const storeIds = stores.map((s: { id: string }) => s.id);
  if (storeIds.length === 0) return res.json({ items: [] });
  const ratings = await prisma.rating.findMany({
    where: { storeId: { in: storeIds } },
    include: { user: { select: { id: true, name: true, email: true } }, store: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });
  const items = ratings.map((r: { user: any; store: any; ratingValue: number; createdAt: Date }) => ({
    user: r.user,
    store: r.store,
    ratingValue: r.ratingValue,
    ratedAt: r.createdAt,
  }));
  return res.json({ items });
}

export async function viewAverageRating(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  const stores = await prisma.store.findMany({ where: { ownerId: req.user.id }, select: { id: true, name: true } });
  const storeIds = stores.map((s: { id: string }) => s.id);
  if (storeIds.length === 0) return res.json({ items: [] });
  const groups = await prisma.rating.groupBy({ by: ["storeId"], where: { storeId: { in: storeIds } }, _avg: { ratingValue: true }, _count: { ratingValue: true } });
  const map = new Map<string, { storeId: string; _avg: { ratingValue: number | null }; _count: { ratingValue: number } }>(
    groups.map((g: { storeId: string; _avg: { ratingValue: number | null }; _count: { ratingValue: number } }) => [g.storeId, g])
  );
  const items = stores.map((s: { id: string; name: string }) => {
    const g = map.get(s.id);
    const avg = g?._avg.ratingValue ?? 0;
    const count = g?._count.ratingValue ?? 0;
    return { storeId: s.id, storeName: s.name, averageRating: Number((avg || 0).toFixed(2)), ratingsCount: count };
  });
  return res.json({ items });
}