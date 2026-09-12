import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Paramètres | Clinique N' };

const sections = [
  {
    titre: 'Sécurité',
    description: 'Mot de passe, authentification à deux facteurs (2FA TOTP)',
    lien: { href: '/mon-compte', libelle: 'Gérer →' },
  },
  {
    titre: 'Notifications',
    description: 'Email, SMS, Push — rappels de rendez-vous',
    lien: null,
  },
  {
    titre: 'Confidentialité (RGPD)',
    description: 'Exporter ou supprimer vos données personnelles',
    lien: null,
  },
  {
    titre: 'Langue et région',
    description: "Langue d'affichage, devise, fuseau horaire",
    lien: null,
  },
];

export default function PageParametresCompte() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Paramètres du compte</h1>
        <p className="text-muted-foreground">Sécurité, notifications et confidentialité</p>
      </div>
      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.titre} className="rounded-2xl border bg-card p-5 flex items-center justify-between">
            <div>
              <p className="font-medium">{section.titre}</p>
              <p className="text-sm text-muted-foreground">{section.description}</p>
            </div>
            {section.lien ? (
              <Link href={section.lien.href} className="text-sm text-primary font-medium hover:underline shrink-0 ml-4">
                {section.lien.libelle}
              </Link>
            ) : (
              <span className="text-xs text-muted-foreground shrink-0 ml-4 rounded-full border px-2.5 py-1">
                Bientôt disponible
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
