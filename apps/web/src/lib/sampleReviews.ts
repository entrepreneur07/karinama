export type CustomerReview = {
  id: string;
  name: string;
  city: string;
  productName: string;
  productSlug: string;
  rating: number;
  quote: string;
  date: string;
};

/** Placeholder reviews — replace with real testimonials as catalog grows. */
export const SAMPLE_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Ananya Mehta',
    city: 'Bengaluru',
    productName: 'Bhadoi Kora Table Runner',
    productSlug: 'bhadoi-kora-table-runner',
    rating: 5,
    quote:
      'The runner arrived with loom documentation and a note from the weaver — exactly the authenticity I was looking for. It has lived on our dining table for three months and the kora has only grown softer.',
    date: '2025-11-12',
  },
  {
    id: 'rev-2',
    name: 'Rohan Kapoor',
    city: 'Gurugram',
    productName: 'Jandiala Solid Brass Handi',
    productSlug: 'jandiala-solid-brass-handi',
    rating: 5,
    quote:
      'Heavy, honest brass — no plating tricks. Checkout was straightforward and the chronicle pack made it easy to explain the craft story to guests. Worth the wait for made-to-order metalwork.',
    date: '2025-10-28',
  },
  {
    id: 'rev-3',
    name: 'Priya Nair',
    city: 'Kochi',
    productName: 'Bhadoi Kora Table Runner',
    productSlug: 'bhadoi-kora-table-runner',
    rating: 4,
    quote:
      'Beautiful ivory selvedge and a calm, undyed palette that works with both brass and wood serveware. WhatsApp follow-up on shipping was prompt and personal.',
    date: '2025-09-03',
  },
];