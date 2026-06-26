import type { ClientApi } from '../client';
import type { ReponsePagee, ParametresPagination } from '@clinique-n/types';

interface ProfilMedecin {
  id: number; nom: string; prenom: string; specialite: string;
  photo_profil?: string; note_moyenne: number; nombre_avis: number;
  cliniques: { id: number; nom: string }[];
  services: { id: number; nom: string }[];
  biographie?: string; est_actif: boolean;
}
interface StatistiquesRevenus {
  total: number; commissions: number;
  periodes: { date: string; montant: number }[];
}

export function creerServiceMedecins(client: ClientApi) {
  return {
    rechercherMedecins: (p: ParametresPagination & { specialite?: string; ville?: string; clinique_id?: number }) =>
      client.obtenir<ReponsePagee<ProfilMedecin>>('/medecins/rechercher', p),
    obtenirMedecin: (id: number) => client.obtenir<ProfilMedecin>(`/medecins/${id}`),
    obtenirMonProfil: () => client.obtenir<ProfilMedecin>('/medecins/moi'),
    obtenirMesRevenus: (periode: 'semaine' | 'mois' | 'trimestre' | 'annee') =>
      client.obtenir<StatistiquesRevenus>('/medecins/moi/revenus', { periode }),
  };
}
