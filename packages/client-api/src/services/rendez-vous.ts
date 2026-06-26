import type { ClientApi } from '../client';
import type { RendezVous, CreerRendezVousDto, CreneauDisponible, ParametresRechercheCreneau, ReponsePagee, ParametresPagination } from '@clinique-n/types';

export function creerServiceRendezVous(client: ClientApi) {
  return {
    obtenirCreneauxDisponibles: (p: ParametresRechercheCreneau) =>
      client.obtenir<CreneauDisponible[]>('/rendez-vous/creneaux', {
        medecin_id: p.medecin_id, service_id: p.service_id, date: p.date, clinique_id: p.clinique_id,
      }),
    creerRendezVous: (donnees: CreerRendezVousDto) => client.creer<RendezVous>('/rendez-vous', donnees),
    obtenirMesRendezVous: (p: ParametresPagination & { statut?: string }) =>
      client.obtenir<ReponsePagee<RendezVous>>('/rendez-vous/moi', p),
    obtenirRendezVous: (id: number) => client.obtenir<RendezVous>(`/rendez-vous/${id}`),
    annulerRendezVous: (id: number, motif?: string) => client.modifier<RendezVous>(`/rendez-vous/${id}/annuler`, { motif }),
    confirmerRendezVous: (id: number) => client.modifier<RendezVous>(`/rendez-vous/${id}/confirmer`, {}),
    terminerRendezVous: (id: number) => client.modifier<RendezVous>(`/rendez-vous/${id}/terminer`, {}),
    marquerAbsent: (id: number) => client.modifier<RendezVous>(`/rendez-vous/${id}/absent`, {}),
    listerRendezVous: (p: ParametresPagination & { statut?: string; medecin_id?: number; clinique_id?: number; date_debut?: string; date_fin?: string }) =>
      client.obtenir<ReponsePagee<RendezVous>>('/rendez-vous', p),
  };
}
