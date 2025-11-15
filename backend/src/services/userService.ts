import { prisma } from "../prisma/client";
import { hashPassword } from "../utils/password";

export async function createUser(data: { name: string; email: string; address: string; password: string; role: "admin" | "user" | "owner" }) {
  const hashed = await hashPassword(data.password);
  return prisma.user.create({ data: { ...data, password: hashed } });
}

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function listUsers(where: any, skip: number, take: number, orderBy: any) {
  return prisma.user.findMany({ where, skip, take, orderBy, select: { id: true, name: true, email: true, address: true, role: true, createdAt: true } });
}
