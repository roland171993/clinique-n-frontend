import type { NextConfig } from 'next';

/** Configuration Next.js — Frontend Public Clinique N (optimisé SEO) */
const configurationNext: NextConfig = {
  transpilePackages: [
    '@clinique-n/ui', '@clinique-n/client-api',
    '@clinique-n/types', '@clinique-n/auth', '@clinique-n/i18n',
  ],
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: '**.clinique-n.com' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }];
  },
  async redirects() {
    return [
      { source: '/index', destination: '/', permanent: true },
      { source: '/accueil', destination: '/', permanent: true },
    ];
  },
};

export default configurationNext;
