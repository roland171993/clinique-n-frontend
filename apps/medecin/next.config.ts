import type { NextConfig } from 'next';

/** Configuration Next.js — Dashboard Médecin Clinique N */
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
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }];
  },
};

export default configurationNext;
