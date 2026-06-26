import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Paramètres | Clinique N' };

export default function PageParametresCompte() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Paramètres du compte</h1>
        <p className="text-muted-foreground">Sécurité, notifications et confidentialité</p>
      </div>
      <div className="space-y-4">
        {[
          { titre: 'Sécurité', description: 'Mot de passe, authentification à deux facteurs (2FA TOTP)', statut: '🔐 Configurer' },
          { titre: 'Notifications', description: 'Email, SMS, Push — rappels de rendez-vous', statut: '🔔 Configurer' },
          { titre: 'Confidentialité (RGPD)', description: 'Exporter ou supprimer vos données personnelles', statut: '🛡️ Gérer' },
          { titre: 'Langue et région', description: "Langue d'affichage, devise, fuseau horaire", statut: '🌍 Modifier' },
        ].map((section) => (
          <div key={section.titre} className="rounded-2xl border bg-card p-5 flex items-center justify-between">
            <div>
              <p className="font-medium">{section.titre}</p>
              <p className="text-sm text-muted-foreground">{section.description}</p>
            </div>
            <button className="text-sm text-primary font-medium hover:underline shrink-0 ml-4">
              {section.statut}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
