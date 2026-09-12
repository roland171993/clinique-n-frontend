import type { ClientApi } from '../client';
import type { Facture, ReponsePagee, StatistiquesFacturation } from '@clinique-n/types';

/** Paramètres de pagination réels attendus par le backend Python (page / per_page). */
interface ParametresPaginationFactures {
  page?: number;
  per_page?: number;
}

export function creerServiceFactures(client: ClientApi) {
  return {
    // Backend réel : GET /mes-factures (pas /factures/moi).
    obtenirMesFactures: (p: ParametresPaginationFactures) =>
      client.obtenir<ReponsePagee<Facture>>('/mes-factures', p),
    obtenirFacture: (id: number) => client.obtenir<Facture>(`/factures/${id}`),
    // Vue admin, tous établissements — pas de route /factures accessible au patient.
    listerFactures: (p: ParametresPaginationFactures & { statut?: string | undefined }) =>
      client.obtenir<ReponsePagee<Facture>>('/admin/facturation', p),
    // PATCH /admin/facturation/{id}/statut — statut ∈ issued | paid | cancelled.
    changerStatutFacture: (id: number, statut: 'issued' | 'paid' | 'cancelled') =>
      client.modifier<Facture>(`/admin/facturation/${id}/statut`, { statut }),
    obtenirStatistiquesFacturation: () =>
      client.obtenir<StatistiquesFacturation>('/admin/facturation/statistiques'),
  };
}
