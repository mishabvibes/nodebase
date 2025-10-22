import { PrismaClient } from "@/generated/prisma";

// For development, connect to a single database instance
const globalForPrisma = global as unknown as {
    prisma: PrismaClient
};
// For production, export a singleton instance likes below
// const prisma = new PrismaClient();
// For development, connect to a new database instance for each module load
const prisma = globalForPrisma.prisma || new PrismaClient();

// In development, connect to a new database instance for each module load
if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

export default prisma;