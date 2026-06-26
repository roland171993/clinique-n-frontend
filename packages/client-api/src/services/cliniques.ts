import type { ClientApi } from '../client';
import type { ReponsePagee, ParametresPagination } from '@clinique-n/types';

interface ProfilClinique {
  id: number; nom: string; adresse: string; ville: string;
  telephone: string; email: string; logo?: string; galerie: string[];
  note_moyenne: number; latitude?: number; longitude?: number; est_actif: boolean;
}

export function creerServiceCliniques(client: ClientApi) {
  return {
    listerCliniques: (p: ParametresPagination & { ville?: string; specialite?: string }) =>
      client.obtenir<ReponsePagee<ProfilClinique>>('/cliniques', p),
    obtenirClinique: (id: number) => client.obtenir<ProfilClinique>(`/cliniques/${id}`),
    rechercherCliniques: (requete: string) =>
      client.obtenir<ProfilClinique[]>('/cliniques/rechercher', { q: requete }),
  };
}
