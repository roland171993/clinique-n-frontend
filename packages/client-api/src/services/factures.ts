import type { ClientApi } from '../client';
import type { Facture, ReponsePagee, ParametresPagination } from '@clinique-n/types';

export function creerServiceFactures(client: ClientApi) {
  return {
    obtenirMesFactures: (p: ParametresPagination) =>
      client.obtenir<ReponsePagee<Facture>>('/factures/moi', p),
    obtenirFacture: (id: number) => client.obtenir<Facture>(`/factures/${id}`),
    obtenirUrlPdfFacture: (id: number) => client.obtenir<{ url: string }>(`/factures/${id}/pdf`),
    listerFactures: (p: ParametresPagination & { statut?: string }) =>
      client.obtenir<ReponsePagee<Facture>>('/factures', p),
  };
}
