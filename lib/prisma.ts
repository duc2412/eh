import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const createPrismaClient = () => {
  const isBuild = process.env.NEXT_PHASE === 'phase-production-build';
  const isDev = process.env.NODE_ENV !== 'production' && !isBuild;
  
  let databaseUrl: string | undefined;
  
  if (isBuild) {
    databaseUrl = process.env.DATABASE_URL;
    if (databaseUrl) {
      try {
        const url = new URL(databaseUrl);
        url.searchParams.set('connection_limit', '1');
        url.searchParams.set('pool_timeout', '20');
        if (!url.searchParams.has('pgbouncer')) {
          url.searchParams.set('pgbouncer', 'true');
        }
        databaseUrl = url.toString();
      } catch (e) {
        console.error('Failed to parse DATABASE_URL during build');
      }
    }
  } else if (isDev) {
    databaseUrl = process.env.DIRECT_URL || process.env.DATABASE_URL;
  } else {
    databaseUrl = process.env.DATABASE_URL;
  }

  const client = new PrismaClient({
    datasources: {
      db: {
        url: databaseUrl
      }
    },
    log: process.env.NODE_ENV === 'production' ? ['error'] : ['error', 'warn'],
  });

  if (isDev) {
    console.log('✓ Prisma Client initialized');
  }

  return client;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (!globalForPrisma.prisma) {
  globalForPrisma.prisma = prisma;
}

export default prisma;
