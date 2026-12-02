import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

// Reuse one Prisma client in development (hot reload would otherwise
// open a new database connection on every file save).
const globalForPrisma = globalThis as unknown as {
  prisma?: InstanceType<typeof PrismaClient>;
};

function createClient() {
  // App queries use the pooled URL (better for serverless/Vercel).
  // Prisma CLI commands (db push) use DATABASE_URL from prisma.config.ts.
  const connectionString = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL;
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
