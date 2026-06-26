import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { auth } from '@/auth';
import { Fournisseurs } from './providers';
import './globals.css';

const policeInter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: { template: '%s | Clinique N — Médecin', default: 'Clinique N — Espace Médecin' },
  description: 'Espace de gestion pour les médecins et cliniques — Clinique N',
  robots: { index: false, follow: false },
};

export default async function LayoutRacine({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${policeInter.variable} font-sans antialiased`}>
        <Fournisseurs session={session}>{children}</Fournisseurs>
      </body>
    </html>
  );
}
