import type { ClientApi } from '../client';
import type { ReponsePagee } from '@clinique-n/types';

/** Question fréquente — reflète FAQSchema du backend Python. */
export interface QuestionFrequente {
  id: number;
  question: string;
  reponse: string;
  category: string | null;
  est_actif: boolean;
  ordre_affichage: number;
  created_at: string;
  updated_at: string;
}

interface ParametresListeFaqs {
  page?: number;
  per_page?: number;
  category?: string;
}

export function creerServiceFaq(client: ClientApi) {
  return {
    listerFaqs: (p: ParametresListeFaqs) =>
      client.obtenir<ReponsePagee<QuestionFrequente>>('/faq', p),
  };
}
