import type { ClientApi } from '../client';
import type { ReponsePagee } from '@clinique-n/types';

/** Portefeuille électronique — reflète WalletSchema du backend Python (module portefeuille). */
export interface Portefeuille {
  id: number;
  id_utilisateur: number;
  solde: string;
  devise: string;
  created_at: string;
  updated_at: string;
}

/** Ligne d'historique — reflète WalletHistorySchema du backend Python. */
export interface TransactionPortefeuille {
  id: number;
  id_portefeuille: number;
  montant: string;
  type: 'credit' | 'debit';
  reference: string | null;
  description: string | null;
  solde_apres: string;
  created_at: string;
  updated_at: string;
}

interface ParametresPaginationPortefeuille {
  page?: number;
  per_page?: number;
}

export function creerServicePortefeuille(client: ClientApi) {
  return {
    obtenirMonPortefeuille: () => client.obtenir<Portefeuille>('/portefeuille'),
    obtenirHistorique: (p: ParametresPaginationPortefeuille) =>
      client.obtenir<ReponsePagee<TransactionPortefeuille>>('/portefeuille/historique', p),
    crediter: (donnees: { montant: number; passerelle: string; reference?: string }) =>
      client.creer<Portefeuille>('/portefeuille/crediter', donnees),
  };
}
