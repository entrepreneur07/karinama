import { PrismaNeon } from '@prisma/adapter-neon';
import { neonConfig } from '@neondatabase/serverless';
import { PrismaClient } from '@prisma/client';
import ws from 'ws';

neonConfig.webSocketConstructor = ws;

const globalForPrisma = globalThis as unknown as {
  prisma?: ReturnType<typeof createPrismaClient>;
};

function useTcpDriver() {
  if (process.env.KARINAMA_DATABASE_DRIVER === 'tcp') return true;
  if (process.env.KARINAMA_DATABASE_DRIVER === 'websocket') return false;
  return process.env.NODE_ENV === 'development' && !process.env.VERCEL;
}

function withQueryParams(url: string, params: Record<string, string>) {
  const parsed = new URL(url);
  for (const [key, value] of Object.entries(params)) {
    if (!parsed.searchParams.has(key)) {
      parsed.searchParams.set(key, value);
    }
  }
  return parsed.toString();
}

function resolveConnectionString() {
  const pooled = process.env.DATABASE_URL;
  const direct = process.env.DIRECT_URL;
  if (!pooled && !direct) {
    throw new Error('DATABASE_URL is not set');
  }
  let url = useTcpDriver() ? (direct ?? pooled!) : (pooled ?? direct!);
  if (useTcpDriver()) {
    url = withQueryParams(url, { connect_timeout: '30', pool_timeout: '30' });
  }
  return url;
}

function isConnectionError(err: unknown): boolean {
  if (err && typeof err === 'object' && 'code' in err) {
    const code = (err as { code?: string }).code;
    if (code === 'P1001' || code === 'P1008' || code === 'P1017') return true;
  }
  const message = err instanceof Error ? err.message : String(err ?? '');
  return /can't reach database|connection terminated|ECONNREFUSED|ENOTFOUND|P1001/i.test(
    message,
  );
}

function connectionRetryAttempts() {
  if (process.env.VERCEL) return 2;
  return 4;
}

function connectionRetryDelayMs(attempt: number) {
  if (process.env.VERCEL) return 150 * (attempt + 1);
  return 700 * (attempt + 1);
}

async function withConnectionRetry<T>(
  fn: () => Promise<T>,
  maxAttempts = connectionRetryAttempts(),
): Promise<T> {
  let last: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      if (!isConnectionError(err) || attempt === maxAttempts - 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, connectionRetryDelayMs(attempt)));
    }
  }
  throw last;
}

function createPrismaClient() {
  const connectionString = resolveConnectionString();
  const base =
    useTcpDriver()
      ? new PrismaClient({
          datasources: { db: { url: connectionString } },
        })
      : new PrismaClient({
          adapter: new PrismaNeon({ connectionString }),
        });

  return base.$extends({
    query: {
      $allOperations({ args, query }) {
        return withConnectionRetry(() => query(args));
      },
    },
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// Reuse one client per serverless instance (warm invocations skip connect churn).
globalForPrisma.prisma = prisma;