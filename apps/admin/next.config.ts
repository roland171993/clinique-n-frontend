import type { NextConfig } from 'next';

/** Configuration Next.js — Dashboard Admin Clinique N */
const configurationNext: NextConfig = {
  // Transpiler les packages du monorepo
  transpilePackages: [
    '@clinique-n/ui',
    '@clinique-n/client-api',
    '@clinique-n/types',
    '@clinique-n/auth',
    '@clinique-n/i18n',
  ],
  experimental: {
    // React Server Components optimisations
    serverComponentsExternalPackages: [],
  },
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: '**.clinique-n.com' },
    ],
  },
  // En-têtes de sécurité HTTP
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default configurationNext;
