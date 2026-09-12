import type { ClientApi } from '../client';
import type {
  Consultation, RapportMedical, Ordonnance, SignesVitaux, ReponsePagee, ParametresPagination,
} from '@clinique-n/types';

interface CreerConsultationDto {
  id_patient: number;
  id_rendez_vous?: number;
  motif_principal?: string;
}

interface UpsertRapportMedicalDto {
  symptomes?: string;
  diagnostic?: string;
  traitement?: string;
  tension_arterielle?: string;
  temperature?: string;
  poids?: string;
  notes_complementaires?: string;
}

interface CreerOrdonnanceDto {
  nom_medicament: string;
  posologie?: string;
  frequence?: string;
  duree_jours?: number;
  instructions?: string;
  est_chronique?: boolean;
}

export function creerServiceConsultations(client: ClientApi) {
  return {
    // Crée l'encounter — le motif/symptomes/diagnostic vivent séparément dans le rapport médical.
    creerConsultation: (d: CreerConsultationDto) => client.creer<Consultation>('/consultations', d),
    // Backend réel : GET /medecin/consultations (ajouté — aucun endpoint doctor-scoped n'existait,
    // seul /mes-consultations réservé aux patients et /admin/consultations réservé aux admins).
    obtenirMesConsultations: (p: ParametresPagination) =>
      client.obtenir<ReponsePagee<Consultation>>('/medecin/consultations', {
        page: p.page, per_page: p.taille_page,
      }),
    // Patient connecté — GET /mes-consultations (distinct de l'endpoint médecin ci-dessus,
    // qui liste les consultations du médecin connecté sur un chemin différent).
    obtenirMesConsultationsPatient: (p: ParametresPagination) =>
      client.obtenir<ReponsePagee<Consultation>>('/mes-consultations', {
        page: p.page, per_page: p.taille_page,
      }),
    // Patient connecté — GET /mes-ordonnances, renvoie un tableau simple (non paginé)
    // de toutes les ordonnances du patient, tous consultations confondues.
    obtenirMesOrdonnancesPatient: () => client.obtenir<Ordonnance[]>('/mes-ordonnances'),
    obtenirConsultation: (id: number) => client.obtenir<Consultation>(`/consultations/${id}`),
    mettreAJourConsultation: (id: number, donnees: {
      date_suivi?: string; notes_suivi?: string; statut?: 'open' | 'closed';
    }) => client.remplacer<Consultation>(`/consultations/${id}`, donnees),
    obtenirRapportMedical: (idConsultation: number) =>
      client.obtenir<RapportMedical>(`/consultations/${idConsultation}/rapport-medical`),
    enregistrerRapportMedical: (idConsultation: number, donnees: UpsertRapportMedicalDto) =>
      client.creer<RapportMedical>(`/consultations/${idConsultation}/rapport-medical`, donnees),
    obtenirOrdonnances: (idConsultation: number) =>
      client.obtenir<Ordonnance[]>(`/consultations/${idConsultation}/ordonnances`),
    creerOrdonnance: (idConsultation: number, donnees: CreerOrdonnanceDto) =>
      client.creer<Ordonnance>(`/consultations/${idConsultation}/ordonnances`, donnees),
    // Signes vitaux — module distinct (signe_vital), pas imbriqué sous /patients ou /consultations.
    // Le médecin consulte les constantes d'un patient via /admin/signes-vitaux?id_patient=X
    // (rôle "doctor" autorisé malgré le préfixe /admin) et les enregistre via POST /signes-vitaux.
    obtenirSignesVitaux: (idPatient: number, p: ParametresPagination) =>
      client.obtenir<ReponsePagee<SignesVitaux>>('/admin/signes-vitaux', {
        id_patient: idPatient, page: p.page, per_page: p.taille_page,
      }),
    enregistrerSignesVitaux: (donnees: {
      id_patient: number;
      id_rendez_vous?: number;
      tension_systolique?: number;
      tension_diastolique?: number;
      frequence_cardiaque?: number;
      temperature?: number;
      poids?: number;
      taille?: number;
      saturation_oxygene?: number;
      glycemie?: number;
      notes?: string;
    }) => client.creer<SignesVitaux>('/signes-vitaux', donnees),
  };
}
