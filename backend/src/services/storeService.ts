import { prisma } from "../prisma/client";
import { addStoreSchema } from "../validation/schemas";

export async function createStore(ownerId: string, storeData: { name: string; email?: string | null; address: string }) {
  // Validate the store data
  const validatedData = addStoreSchema.omit({ ownerId: true }).parse(storeData);
  
  return await prisma.store.create({
    data: {
      ...validatedData,
      ownerId,
    },
  });
}

export async function getStoresByOwner(ownerId: string) {
  return await prisma.store.findMany({
    where: {
      ownerId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function deleteStore(ownerId: string, storeId: string) {
  // Check if store exists and belongs to the owner
  const existingStore = await prisma.store.findUnique({ 
    where: { 
      id: storeId,
      ownerId: ownerId 
    } 
  });
  
  if (!existingStore) {
    throw new Error("Store not found or unauthorized");
  }
  
  return await prisma.store.delete({ where: { id: storeId } });
}