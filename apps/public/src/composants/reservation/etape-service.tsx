'use client';
// Étape 2 — Sélection du service
import { useStoreReservation } from '@/store/reservation';
import { Clock, ChevronLeft } from 'lucide-react';

const servicesExemples = [
  { id: 1, nom: 'Consultation générale', duree: 20, prix: 50 },
  { id: 2, nom: 'Suivi diabète',         duree: 30, prix: 65 },
  { id: 3, nom: 'Bilan de santé',        duree: 45, prix: 80 },
  { id: 4, nom: 'Téléconsultation',      duree: 15, prix: 40 },
];

export function EtapeSelectionService() {
  const { nomMedecin, definirService, allerEtape } = useStoreReservation();

  return (
    <div className="space-y-5">
      <div>
        <button
          onClick={() => allerEtape('selection-medecin')}
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-3"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Changer de médecin
        </button>
        <h2 className="text-xl font-semibold">Choisissez un service</h2>
        <p className="text-sm text-muted-foreground">Services proposés par {nomMedecin}</p>
      </div>

      <div className="space-y-3">
        {servicesExemples.map((service) => (
          <button
            key={service.id}
            onClick={() => definirService(service.id, service.nom, service.prix)}
            className="w-full flex items-center justify-between p-4 rounded-xl border hover:border-primary hover:bg-primary/5 transition-all text-left group"
          >
            <div>
              <p className="font-semibold group-hover:text-primary transition-colors">{service.nom}</p>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                <Clock className="h-3.5 w-3.5" /> {service.duree} minutes
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-primary">{service.prix} €</p>
              <p className="text-xs text-muted-foreground">TTC</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
