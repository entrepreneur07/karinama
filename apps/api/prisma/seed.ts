import { PrismaClient, ProductStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.inquiry.deleteMany();
  await prisma.product.deleteMany();
  await prisma.chronicle.deleteMany();

  const wood = await prisma.chronicle.create({
    data: {
      code: '01',
      slug: 'wood-lathe',
      title: 'The Wood Lathe',
      subtitle: 'Khojwa turned wood',
      cluster: 'Khojwa, Varanasi',
      materials: 'Sheesham, mango, lacquer',
      storyHook:
        'At the kharkhana bench, the lathe turns memory into form — toys, bowls, and architectural objects shaped by generations of hand skill.',
      heroImageUrl: 'https://images.unsplash.com/photo-1452860606245-08befc0ff690?w=1600&q=80',
      sortOrder: 1,
    },
  });

  const brass = await prisma.chronicle.create({
    data: {
      code: '02',
      slug: 'living-brass',
      title: 'Living Brass',
      subtitle: 'Solid brass, no plating',
      cluster: 'Kashmiriganj & Moradabad supply lines',
      materials: 'Solid brass (magnet-test verified)',
      storyHook:
        'We document provenance and weight — candleholders, vessels, and hardware co-developed with foundries that still pour true yellow brass.',
      heroImageUrl: 'https://images.unsplash.com/photo-1610701596007-115028617175b?w=1600&q=80',
      sortOrder: 2,
    },
  });

  const textile = await prisma.chronicle.create({
    data: {
      code: '03',
      slug: 'shuttle-adda',
      title: 'Shuttle & Adda',
      subtitle: 'Kilim, kora, and handloom',
      cluster: 'Bhadoi · Mirzapur corridors',
      materials: 'Wool, cotton kora, natural dyes',
      storyHook:
        'From loom to living room — flatweaves and soft furnishings that carry the rhythm of the shuttle and the pause of the adda.',
      heroImageUrl: 'https://images.unsplash.com/photo-1588444837495-c7b2fc05548d?w=1600&q=80',
      sortOrder: 3,
    },
  });

  const products = [
    {
      slug: 'sheesham-bowl-khojwa',
      name: 'Sheesham Turned Bowl',
      chronicleId: wood.id,
      description:
        'Prototype from Khojwa lathe workshops. Grain-forward sheesham, food-safe finish options under co-development with partner karkhana.',
      materials: 'Solid sheesham',
      dimensionsIn: '8" Ø × 3" H',
      dimensionsCm: '20 × 8 cm',
      clusterLocation: 'Khojwa, Varanasi',
      status: ProductStatus.IN_DEVELOPMENT,
      images: ['https://images.unsplash.com/photo-1610701596011-b8e4a4b5e4c0?w=1200&q=80'],
      sortOrder: 1,
    },
    {
      slug: 'lathe-sculpture-study',
      name: 'Lathe Sculpture Study',
      chronicleId: wood.id,
      description: 'Architectural turning study for export sampling — documenting tolerances and export-grade lacquer systems.',
      materials: 'Mango wood, natural lacquer',
      status: ProductStatus.IN_DEVELOPMENT,
      images: ['https://images.unsplash.com/photo-1513507803901-2aaeb8ead000?w=1200&q=80'],
      sortOrder: 2,
    },
    {
      slug: 'solid-brass-candleholder',
      name: 'Solid Brass Candleholder',
      chronicleId: brass.id,
      description:
        'Weighted solid-brass column candleholder. Magnet-tested blank stock; finish palette in development with US boutique buyers.',
      materials: 'Solid brass',
      dimensionsIn: '3" Ø × 9" H',
      priceUsdCents: 0,
      status: ProductStatus.IN_DEVELOPMENT,
      images: ['https://images.unsplash.com/photo-1513397504730-10a826b8de5a?w=1200&q=80'],
      sortOrder: 1,
    },
    {
      slug: 'brass-vessel-prototype',
      name: 'Brass Vessel Prototype',
      chronicleId: brass.id,
      description: 'Table vessel with hammered interior — export documentation pack includes weight, alloy declaration, and care card.',
      materials: 'Solid brass',
      status: ProductStatus.IN_DEVELOPMENT,
      images: ['https://images.unsplash.com/photo-1610701596007-115028617175b?w=1200&q=80'],
      sortOrder: 2,
    },
    {
      slug: 'kora-table-runner',
      name: 'Kora Table Runner',
      chronicleId: textile.id,
      description: 'Undyed kora cotton runner woven for hospitality sampling. Chronicle includes artisan lane and loom count.',
      materials: 'Handwoven kora cotton',
      status: ProductStatus.IN_DEVELOPMENT,
      images: ['https://images.unsplash.com/photo-1588444837495-c7b2fc05548d?w=1200&q=80'],
      sortOrder: 1,
    },
    {
      slug: 'kilim-cushion-cover',
      name: 'Kilim Cushion Cover',
      chronicleId: textile.id,
      description: 'Bhadoi-influenced flatweave motif — zipper back, insert optional for US retail partners.',
      materials: 'Wool flatweave, cotton back',
      status: ProductStatus.AVAILABLE,
      priceUsdCents: 6800,
      images: ['https://images.unsplash.com/photo-1586105251261-72a75649a25d?w=1200&q=80'],
      sortOrder: 2,
    },
  ];

  for (const p of products) {
    const { images, ...rest } = p;
    await prisma.product.create({
      data: {
        ...rest,
        images: JSON.stringify(images),
      },
    });
  }

  console.log('Seed complete: 3 chronicles, 6 objects');
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });