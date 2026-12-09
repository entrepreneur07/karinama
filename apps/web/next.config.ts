import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/about/what-we-are',
        destination: '/about/our-story',
        permanent: true,
      },
    ];
  },
  transpilePackages: ['@karinama/api'],
  serverExternalPackages: ['@prisma/client', '@prisma/adapter-neon', '@neondatabase/serverless', 'ws'],
  images: {
    formats: ['image/avif', 'image/webp'],
    /** No 3840 — avoids oversized srcset entries; hero max is 2048 (see image `sizes` on each Image). */
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 60,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

export default nextConfig;