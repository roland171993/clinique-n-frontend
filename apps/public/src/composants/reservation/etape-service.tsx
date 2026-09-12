'use client';
// Étape 2 — Sélection du service (GET /services — informatif, non lié au RDV côté backend)
import { useStoreReservation } from '@/store/reservation';
import { useListeServices } from '@/hooks/use-services';
import { Chargement, Alerte } from '@clinique-n/ui';
import { Clock, ChevronLeft } from 'lucide-react';

export function EtapeSelectionService() {
  const { labelMedecin, definirService, allerEtape } = useStoreReservation();
  const { data, isLoading, isError } = useListeServices({ per_page: 20 });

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
        <p className="text-sm text-muted-foreground">{labelMedecin ?? 'Services disponibles'}</p>
      </div>

      {isLoading ? (
        <Chargement texte="Chargement des services..." />
      ) : isError ? (
        <Alerte variante="destructif"><p>Impossible de charger les services. Veuillez réessayer.</p></Alerte>
      ) : !data?.data.length ? (
        <div className="space-y-3">
          <div className="text-center py-8 text-muted-foreground">
            <p className="font-medium">Aucun service disponible</p>
            <p className="text-sm mt-1">Vous pouvez continuer avec une consultation standard</p>
          </div>
          <button
            onClick={() => definirService(null, null, null)}
            className="w-full inline-flex h-10 items-center justify-center rounded-xl border px-6 text-sm font-medium hover:bg-accent transition-colors"
          >
            Continuer sans service spécifique →
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {data.data.map((service) => (
            <button
              key={service.id}
              onClick={() => definirService(service.id, service.nom, Number(service.effective_price))}
              className="w-full flex items-center justify-between p-4 rounded-xl border hover:border-primary hover:bg-primary/5 transition-all text-left group"
            >
              <div>
                <p className="font-semibold group-hover:text-primary transition-colors">{service.nom}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                  <Clock className="h-3.5 w-3.5" /> {service.duree_minutes} minutes
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary">{Number(service.effective_price).toLocaleString('fr-FR')} FCFA</p>
                {service.is_discounted && <p className="text-xs text-muted-foreground line-through">{Number(service.prix).toLocaleString('fr-FR')} FCFA</p>}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
