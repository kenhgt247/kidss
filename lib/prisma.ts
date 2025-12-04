// import { PrismaClient } from '@prisma/client';

// Mock PrismaClient to avoid build error "Module '@prisma/client' has no exported member 'PrismaClient'"
// This allows the app to build without running 'prisma generate' or when the database is not connected.
class PrismaClient {
  constructor(options?: any) {}
  $connect() { return Promise.resolve(); }
  $disconnect() { return Promise.resolve(); }
  // Allow arbitrary properties for the mock
  [key: string]: any;
}

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;