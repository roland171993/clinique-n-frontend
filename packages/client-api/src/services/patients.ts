import type { ClientApi } from '../client';
import type { FichePatient, ReponsePagee, ParametresPagination } from '@clinique-n/types';

export function creerServicePatients(client: ClientApi) {
  return {
    listerPatients: (p: ParametresPagination & { statut?: string }) =>
      client.obtenir<ReponsePagee<FichePatient>>('/patients', p),
    obtenirPatient: (id: number) => client.obtenir<FichePatient>(`/patients/${id}`),
    changerStatutPatient: (id: number, statut: 'actif' | 'suspendu') =>
      client.modifier<FichePatient>(`/patients/${id}/statut`, { statut }),
    rechercherPatients: (requete: string) =>
      client.obtenir<FichePatient[]>('/patients/rechercher', { q: requete }),
  };
}
