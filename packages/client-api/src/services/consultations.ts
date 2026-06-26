import type { ClientApi } from '../client';
import type { Consultation, SignesVitaux, ReponsePagee, ParametresPagination } from '@clinique-n/types';

interface CreerConsultationDto {
  rendez_vous_id: number; motif: string; symptomes: string;
  diagnostic: string; plan_traitement: string; notes_suivi?: string;
}

export function creerServiceConsultations(client: ClientApi) {
  return {
    creerConsultation: (d: CreerConsultationDto) => client.creer<Consultation>('/consultations', d),
    obtenirMesConsultations: (p: ParametresPagination) =>
      client.obtenir<ReponsePagee<Consultation>>('/consultations/moi', p),
    obtenirConsultation: (id: number) => client.obtenir<Consultation>(`/consultations/${id}`),
    obtenirSignesVitaux: (patientId: number, p: ParametresPagination) =>
      client.obtenir<ReponsePagee<SignesVitaux>>(`/patients/${patientId}/signes-vitaux`, p),
    enregistrerSignesVitaux: (consultationId: number, signes: Partial<SignesVitaux>) =>
      client.creer<SignesVitaux>(`/consultations/${consultationId}/signes-vitaux`, signes),
  };
}
