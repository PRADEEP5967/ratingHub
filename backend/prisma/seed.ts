import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hash = (pwd: string) => bcrypt.hashSync(pwd, bcrypt.genSaltSync(10));

  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@example.com",
      address: "HQ",
      password: hash("Admin@12345"),
      role: "admin" as Role,
    },
  });

  const owner = await prisma.user.upsert({
    where: { email: "owner@example.com" },
    update: {},
    create: {
      name: "Owner One",
      email: "owner@example.com",
      address: "Owner St",
      password: hash("Owner@12345"),
      role: "owner" as Role,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      name: "Regular User",
      email: "user@example.com",
      address: "User Ave",
      password: hash("User@12345"),
      role: "user" as Role,
    },
  });

  const storeA = await prisma.store.upsert({
    where: { id: "00000000-0000-0000-0000-000000000001" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000001",
      name: "Coffee Corner",
      email: "coffee@example.com",
      address: "123 Brew Rd",
      ownerId: owner.id,
    },
  });

  const storeB = await prisma.store.upsert({
    where: { id: "00000000-0000-0000-0000-000000000002" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000002",
      name: "Pizza Place",
      email: "pizza@example.com",
      address: "456 Slice St",
      ownerId: owner.id,
    },
  });

  await prisma.rating.upsert({
    where: { userId_storeId: { userId: user.id, storeId: storeA.id } },
    update: { ratingValue: 5 },
    create: { userId: user.id, storeId: storeA.id, ratingValue: 5 },
  });

  console.log({ admin: admin.email, owner: owner.email, user: user.email, stores: [storeA.name, storeB.name] });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
