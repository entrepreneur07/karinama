import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@karinama/api'],
  serverExternalPackages: ['@prisma/client', '@prisma/adapter-neon', '@neondatabase/serverless', 'ws'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

export default nextConfig;