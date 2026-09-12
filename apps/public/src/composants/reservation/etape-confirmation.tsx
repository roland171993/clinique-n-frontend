'use client';
// Étape 5 — Confirmation du rendez-vous
import Link from 'next/link';
import { useStoreReservation } from '@/store/reservation';
import { CheckCircle, Calendar, User, Tag, Hash } from 'lucide-react';

export function EtapeConfirmation() {
  const {
    labelMedecin, nomService, creneauISO,
    idRendezVousCreee, referenceRendezVousCreee, reinitialiser,
  } = useStoreReservation();

  return (
    <div className="text-center space-y-6 py-4">
      <div className="flex flex-col items-center gap-3">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-green-700">Rendez-vous confirmé !</h2>
          <p className="text-muted-foreground mt-1">
            Votre réservation {referenceRendezVousCreee ?? `#${idRendezVousCreee ?? ''}`} a bien été enregistrée
          </p>
        </div>
      </div>

      <div className="rounded-2xl border bg-muted/30 p-5 text-left space-y-3">
        {[
          { icone: Hash, libelle: 'Référence', valeur: referenceRendezVousCreee ?? '—' },
          { icone: User, libelle: 'Médecin', valeur: labelMedecin ?? '—' },
          {
            icone: Calendar, libelle: 'Date & heure',
            valeur: creneauISO
              ? new Date(creneauISO).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })
              : '—',
          },
          { icone: Tag, libelle: 'Service', valeur: nomService ?? 'Consultation standard' },
        ].map((item) => (
          <div key={item.libelle} className="flex items-center gap-3">
            <item.icone className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-sm text-muted-foreground w-28 shrink-0">{item.libelle}</span>
            <span className="text-sm font-medium">{item.valeur}</span>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-sm text-blue-700 text-left space-y-1">
        <p className="font-semibold">📅 Rendez-vous en attente de confirmation par le médecin</p>
        <p>🔄 Annulation gratuite jusqu&apos;à 24h avant le rendez-vous</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/mon-compte/rendez-vous"
          className="flex-1 inline-flex h-10 items-center justify-center rounded-xl border px-6 text-sm font-medium hover:bg-accent transition-colors"
        >
          Voir mes rendez-vous
        </Link>
        <button
          onClick={() => { reinitialiser(); window.location.href = '/medecins'; }}
          className="flex-1 inline-flex h-10 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Prendre un autre RDV
        </button>
      </div>
    </div>
  );
}
