import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { auth } from '@/auth';
import { Fournisseurs } from './providers';
import './globals.css';

const policeInter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Clinique N — Admin',
    default: 'Clinique N — Tableau de Bord Administrateur',
  },
  description: 'Plateforme de gestion médicale multimodule — Interface Administrateur',
  robots: { index: false, follow: false },
};

/** Layout racine — wraps avec Providers (auth + TanStack Query) */
export default async function LayoutRacine({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${policeInter.variable} font-sans antialiased`}>
        <Fournisseurs session={session}>
          {children}
        </Fournisseurs>
      </body>
    </html>
  );
}
