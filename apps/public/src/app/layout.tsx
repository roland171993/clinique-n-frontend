import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { auth } from '@/auth';
import { Fournisseurs } from './providers';
import './globals.css';

const policeInter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: { template: '%s | Clinique N', default: 'Clinique N — Votre Santé, Notre Priorité' },
  description: 'Plateforme de santé — Prenez rendez-vous avec les meilleurs médecins en ligne.',
  keywords: ['clinique', 'médecin', 'rendez-vous médical', 'santé', 'consultation'],
  openGraph: {
    type: 'website', locale: 'fr_FR', url: 'https://clinique-n.com',
    siteName: 'Clinique N', title: 'Clinique N — Votre Santé, Notre Priorité',
    description: 'Prenez rendez-vous avec les meilleurs médecins en ligne.',
  },
  robots: { index: true, follow: true },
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
