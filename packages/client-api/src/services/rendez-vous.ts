import type { ClientApi } from '../client';
import type { RendezVous, CreerRendezVousDto, CreneauxDisponibles, ParametresRechercheCreneau, ReponsePagee, ParametresPagination } from '@clinique-n/types';

export function creerServiceRendezVous(client: ClientApi) {
  return {
    // Backend réel : GET /medecins/{id_medecin}/creneaux (module clinic), pas /rendez-vous/creneaux.
    // Renvoie un seul objet { id_medecin, date, slots } — pas un tableau.
    obtenirCreneauxDisponibles: (p: ParametresRechercheCreneau) =>
      client.obtenir<CreneauxDisponibles>(`/medecins/${p.medecin_id}/creneaux`, {
        date: p.date,
      }),
    creerRendezVous: (donnees: CreerRendezVousDto) => client.creer<RendezVous>('/rendez-vous', donnees),
    // GET /rendez-vous s'auto-filtre déjà sur l'utilisateur connecté côté backend — il n'existe pas de route /rendez-vous/moi.
    obtenirMesRendezVous: (p: ParametresPagination & { statut?: string }) =>
      client.obtenir<ReponsePagee<RendezVous>>('/rendez-vous', { ...p, statut: p.statut }),
    obtenirRendezVous: (id: number) => client.obtenir<RendezVous>(`/rendez-vous/${id}`),
    // Le backend exige un motif (5 à 500 caractères) dans le corps de la requête DELETE.
    annulerRendezVous: (id: number, motif: string) =>
      client.supprimerAvecCorps<RendezVous>(`/rendez-vous/${id}`, { motif }),
    // Ces 3 actions sont réservées au médecin côté backend (préfixe /medecin).
    confirmerRendezVous: (id: number) => client.modifier<RendezVous>(`/medecin/rendez-vous/${id}/confirmer`, {}),
    terminerRendezVous: (id: number) => client.modifier<RendezVous>(`/medecin/rendez-vous/${id}/terminer`, {}),
    marquerAbsent: (id: number) => client.modifier<RendezVous>(`/medecin/rendez-vous/${id}/absent`, {}),
    // Agenda du médecin connecté.
    listerRendezVousMedecin: (p: ParametresPagination & { statut?: string; date_debut?: string; date_fin?: string }) =>
      client.obtenir<ReponsePagee<RendezVous>>('/medecin/rendez-vous', p),
    // Vue admin, tous établissements.
    listerRendezVous: (p: ParametresPagination & { statut?: string; medecin_id?: number; clinique_id?: number; date_debut?: string; date_fin?: string }) =>
      client.obtenir<ReponsePagee<RendezVous>>('/admin/rendez-vous', p),
  };
}
