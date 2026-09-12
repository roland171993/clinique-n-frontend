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

/** Corps pour créer/modifier une FAQ (POST/PUT /admin/faq). */
export interface CorpsFaq {
  question?: string;
  reponse?: string;
  category?: string | null;
  est_actif?: boolean;
  ordre_affichage?: number;
}

export function creerServiceFaq(client: ClientApi) {
  return {
    listerFaqs: (p: ParametresListeFaqs) =>
      client.obtenir<ReponsePagee<QuestionFrequente>>(
        '/faq',
        p as Record<string, string | number | boolean | undefined | null>,
      ),

    // ── Admin ──────────────────────────────────────────────────────────────
    listerToutesFaqs: (p: { page?: number; per_page?: number }) =>
      client.obtenir<ReponsePagee<QuestionFrequente>>(
        '/admin/faq',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    creerFaq: (corps: CorpsFaq) => client.creer<QuestionFrequente>('/admin/faq', corps),
    mettreAJourFaq: (id: number, corps: CorpsFaq) =>
      client.remplacer<QuestionFrequente>(`/admin/faq/${id}`, corps),
    supprimerFaq: (id: number) => client.supprimer<void>(`/admin/faq/${id}`),
  };
}
