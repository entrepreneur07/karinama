import { ProductStatus } from '@prisma/client';
import { prisma } from '../src/lib/prisma';

async function main() {
  await prisma.inquiry.deleteMany();
  await prisma.product.deleteMany();
  await prisma.artist.deleteMany();
  await prisma.category.deleteMany();

  const kitchen = await prisma.category.create({
    data: {
      slug: 'kitchen',
      name: 'Kitchen',
      tagline: 'Cookware & ritual vessels',
      description:
        'Functional heritage metal and wood for the kitchen — magnet-tested brass, Thathera lineage, and export-documented finishes.',
      heroImageUrl: '/hero/hero-04.jpg',
      sortOrder: 1,
    },
  });

  const dining = await prisma.category.create({
    data: {
      slug: 'dining',
      name: 'Dining',
      tagline: 'Table & ceremony',
      description:
        'Serveware and textile accents for slow dining — handloom kora, solid brass, and cluster-mapped provenance.',
      heroImageUrl: '/hero/hero-02.jpg',
      sortOrder: 2,
    },
  });

  const homeDecors = await prisma.category.create({
    data: {
      slug: 'home-decors',
      name: 'Decor',
      tagline: 'Objects for the room',
      description:
        'Collector accents and architectural turning — lacquer, relief metal, and chronicle-grade documentation.',
      heroImageUrl: '/hero/hero-03.jpg',
      sortOrder: 3,
    },
  });

  const ramesh = await prisma.artist.create({
    data: {
      slug: 'ramesh-thathera',
      name: 'Ramesh Chand',
      honorific: 'Ustaad',
      title: 'Thathera master · Jandiala Guru',
      cluster: 'Jandiala Guru, Punjab (UNESCO Intangible Cultural Heritage)',
      craftLine: 'Hand-hammered brass · Thathera gharana',
      yearsActive: '1987 — present',
      portraitUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
      bio: 'Ramesh Chand apprenticed under his father at age fourteen in the Thathera bazaar of Jandiala Guru. He works sheet brass through anneal, beat, and burnish cycles — no plating, no hollow cast. Karinama documents his alloy batch cards and finish protocols for each export lot.',
      sortOrder: 1,
    },
  });

  const priya = await prisma.artist.create({
    data: {
      slug: 'priya-bhadoi-loom',
      name: 'Priya Devi',
      title: 'Master weaver · Bhadoi corridor',
      cluster: 'Bhadoi, Uttar Pradesh',
      craftLine: 'Undyed kora · handloom table linens',
      yearsActive: '1998 — present',
      portraitUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
      bio: 'Priya Devi runs a six-loom adda with her sister-in-law, specialising in undyed kora cotton for hospitality and residential table programs. Each runner carries a loom count, reed width, and artisan lane ID in the Karinama chronicle pack.',
      sortOrder: 2,
    },
  });

  const vikram = await prisma.artist.create({
    data: {
      slug: 'vikram-khojwa',
      name: 'Vikram Yadav',
      title: 'Lathe artisan · Khojwa',
      cluster: 'Khojwa, Varanasi',
      craftLine: 'GI wooden lacquerware · architectural turning',
      yearsActive: '2005 — present',
      portraitUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
      bio: 'Vikram Yadav turns sheesham and mango on belt-driven lathes in Khojwa — the Varanasi cluster known for wooden lacquer toys and vessels. He collaborates with Karinama on tolerance sheets and ASTM-aligned lacquer systems for US and EU buyers.',
      sortOrder: 3,
    },
  });

  const specs = (
    entries: Record<string, string>,
  ) => JSON.stringify(entries);

  await prisma.product.create({
    data: {
      slug: 'jandiala-solid-brass-handi',
      name: 'Jandiala Solid Brass Handi',
      categoryId: kitchen.id,
      artistId: ramesh.id,
      description:
        'A ritual-scale handi hammered from a single brass sheet — sized for slow cooking and table presentation. No lacquer, no electroplate; the finish is hand-burnished with a food-safe mineral oil protocol co-developed for export.',
      storyExcerpt:
        'Each vessel is traced to a Thathera lot number, alloy declaration, and magnet-test certificate.',
      materials: 'Solid yellow brass (CuZn alloy), hand-burnished',
      artform: 'Thathera hand hammering',
      giTag: 'Related craft: Thathera Art of Utensil Making (UNESCO ICH)',
      provenance:
        'Sheet brass sourced Moradabad mill lot MB-24-8812 · Hammered and finished Jandiala Guru · QC Varanasi studio',
      authenticityNotes:
        'Magnet-test verified solid brass. Weight tolerance ±3%. Chronicle includes batch alloy %, artisan signature card, and hi-res hammer pattern macro.',
      careInstructions:
        'Hand wash, dry immediately. Periodic food-safe brass oil. Natural patina is expected and documented as non-defect.',
      complianceNotes: 'Food-contact finish protocol documented; FDA-style declaration pack on request for trade partners.',
      dimensionsIn: '9" Ø × 4.5" H',
      dimensionsCm: '23 × 11.5 cm',
      weightGrams: 1240,
      clusterLocation: 'Jandiala Guru → Karinama QC, Varanasi',
      priceUsdCents: 28500,
      priceInrPaise: 2365000,
      status: ProductStatus.AVAILABLE,
      leadTimeDays: 28,
      leadTimeNote: 'Ships across India in 4–6 weeks · Pan-India courier',
      specifications: specs({
        Alloy: 'CuZn solid (no plating)',
        'Wall thickness': '1.8–2.1 mm',
        Finish: 'Hand-burnish + export oil',
        'Magnet test': 'Pass — no ferrous core',
        'Chronicle pack': 'Alloy card, artisan ID, care card, weight log',
      }),
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1513397504730-10a826b8de5a?w=1600&q=85',
        'https://images.unsplash.com/photo-1610701596007-115028617175b?w=1600&q=85',
        'https://images.unsplash.com/photo-1586105251261-72a75649a25d?w=1600&q=85',
      ]),
      sortOrder: 1,
    },
  });

  await prisma.product.create({
    data: {
      slug: 'bhadoi-kora-table-runner',
      name: 'Bhadoi Kora Table Runner',
      categoryId: dining.id,
      artistId: priya.id,
      description:
        'An undyed kora cotton runner woven on a narrow handloom — selvedge preserved, ends hand-finished. Designed for hospitality and residential dining programs that require traceable textile provenance.',
      storyExcerpt: 'Loom count and reed width recorded per piece; no bleach, no optical brighteners.',
      materials: '100% handloom kora cotton, natural ivory',
      artform: 'Bhadoi handloom weaving',
      provenance:
        'Cotton yarn lot BH-KORA-03 · Woven Priya Devi adda · Finished Karinama textile QC',
      authenticityNotes:
        'Each runner ships with loom count (48 picks/in), weave diagram, and artisan lane photograph.',
      careInstructions: 'Cold gentle wash or professional dry clean. Iron on reverse on low heat.',
      dimensionsIn: '16" W × 90" L',
      dimensionsCm: '40 × 230 cm',
      weightGrams: 420,
      clusterLocation: 'Bhadoi, Uttar Pradesh',
      priceUsdCents: 16800,
      priceInrPaise: 1395000,
      status: ProductStatus.AVAILABLE,
      leadTimeDays: 21,
      leadTimeNote: 'Ships across India in 3 weeks · weaving slot reserved per order',
      specifications: specs({
        'Weave': 'Plain kora, handloom',
        'Loom count': '48 picks per inch',
        'Selvedge': 'Hand-finished, no fringe',
        'Dyes': 'None — natural cotton',
        'Chronicle pack': 'Loom card, artisan photo, fold care insert',
      }),
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1588444837495-c7b2fc05548d?w=1600&q=85',
        'https://images.unsplash.com/photo-1513507803901-2aaeb8ead000?w=1600&q=85',
      ]),
      sortOrder: 1,
    },
  });

  await prisma.product.create({
    data: {
      slug: 'khojwa-lacquer-architectural-vessel',
      name: 'Khojwa Lacquer Architectural Vessel',
      categoryId: homeDecors.id,
      artistId: vikram.id,
      description:
        'A turned sheesham vessel with GI-aligned lacquer layers — architectural scale for console and shelf. Documented lathe tolerances and export lacquer stack for EN 71 / ASTM adjacent compliance review.',
      storyExcerpt: 'Varanasi wooden lacquerware GI cluster · belt lathe · multi-coat vegetable lacquer.',
      materials: 'Solid sheesham, natural lacquer (layered)',
      artform: 'Khojwa wood turning & lacquerware',
      giTag: 'Varanasi Wooden Lacquerware (GI)',
      provenance:
        'Sheesham blank Khojwa yard · Turned & lacquered Vikram Yadav · Chronicle imaging Karinama',
      authenticityNotes:
        'Includes lathe tolerance sheet, lacquer MSDS summary, and macro images of coat depth.',
      careInstructions: 'Dust with dry cloth. Avoid prolonged direct sunlight and standing water.',
      complianceNotes: 'Toy-grade lacquer references available for derivative SKU lines; this object is décor.',
      dimensionsIn: '10" Ø × 14" H',
      dimensionsCm: '25 × 35 cm',
      weightGrams: 890,
      clusterLocation: 'Khojwa, Varanasi',
      priceUsdCents: 22400,
      priceInrPaise: 1859000,
      status: ProductStatus.IN_DEVELOPMENT,
      leadTimeDays: 35,
      leadTimeNote: 'Prototype lead 5 weeks · production slots Q2 export calendar',
      specifications: specs({
        'Wood species': 'Sheesham (Dalbergia sissoo)',
        'Lacquer coats': '7 (documented)',
        'Lathe tolerance': '±0.4 mm wall variance',
        'GI cluster': 'Varanasi wooden lacquerware',
        'Chronicle pack': 'Process photos, GI note, artist card',
      }),
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1610701596011-b8e4a4b5e4c0?w=1600&q=85',
        'https://images.unsplash.com/photo-1452860606245-08befc0ff690?w=1600&q=85',
      ]),
      sortOrder: 1,
    },
  });

  console.log('Seed complete: 3 categories, 3 artists, 3 products');
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });