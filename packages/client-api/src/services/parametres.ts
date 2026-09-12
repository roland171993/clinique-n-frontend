import type { ClientApi } from '../client';
import type { ParametreSysteme } from '@clinique-n/types';

/**
 * Service Paramètres système génériques (clé → valeur) — reflète
 * python-api/app/modules/constante/api/routeur.py.
 */
export function creerServiceParametres(client: ClientApi) {
  return {
    listerParametres: () => client.obtenir<ParametreSysteme[]>('/admin/parametres'),
    mettreAJourParametre: (cle: string, valeur: string | null) =>
      client.remplacer<ParametreSysteme>(`/admin/parametres/${cle}`, { valeur }),
  };
}
