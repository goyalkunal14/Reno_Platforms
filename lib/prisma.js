import { PrismaClient } from "@prisma/client";

// Avoids creating a new PrismaClient on every hot reload in dev,
// which would otherwise exhaust the database's connection limit.
const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
