// Prisma client — safe stub until DATABASE_URL is configured
let prisma: any;

try {
  const { PrismaClient } = require("@prisma/client");
  prisma = (global as any).prisma ?? new PrismaClient();
  if (process.env.NODE_ENV !== "production") (global as any).prisma = prisma;
} catch {
  // DATABASE_URL not set yet — stub so the frontend still compiles
  prisma = null;
}

export { prisma };
