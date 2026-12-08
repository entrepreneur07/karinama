import { randomUUID } from 'crypto';

process.env.KARINAMA_DATABASE_DRIVER = 'tcp';

async function main() {
  const { prisma } = await import('../src/lib/prisma');

  const missing = await prisma.order.findMany({
    where: { trackingToken: null },
    select: { id: true },
  });

  for (const row of missing) {
    await prisma.order.update({
      where: { id: row.id },
      data: { trackingToken: randomUUID() },
    });
  }

  console.log(`Backfilled trackingToken on ${missing.length} order(s).`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});