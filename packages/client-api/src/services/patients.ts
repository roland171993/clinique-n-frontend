import type { ClientApi } from '../client';
import type { ProfilUtilisateur, ReponsePagee, ParametresPagination } from '@clinique-n/types';

export function creerServicePatients(client: ClientApi) {
  return {
    listerPatients: (p: ParametresPagination & { statut?: string }) =>
      client.obtenir<ReponsePagee<ProfilUtilisateur>>('/patients', p),
    obtenirPatient: (id: number) => client.obtenir<ProfilUtilisateur>(`/patients/${id}`),
    changerStatutPatient: (id: number, statut: 'actif' | 'suspendu') =>
      client.modifier<ProfilUtilisateur>(`/patients/${id}/statut`, { statut }),
    rechercherPatients: (requete: string) =>
      client.obtenir<ProfilUtilisateur[]>('/patients/rechercher', { q: requete }),
  };
}
