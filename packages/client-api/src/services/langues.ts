import type { ClientApi } from '../client';
import type { CorpsLangue, Langue } from '@clinique-n/types';

/**
 * Service Langues — reflète python-api/app/modules/langue/api/routeur.py.
 * Pas de route DELETE côté backend : seules la création, la mise à jour et
 * la définition par défaut sont supportées côté admin.
 */
export function creerServiceLangues(client: ClientApi) {
  return {
    listerLangues: () => client.obtenir<Langue[]>('/langues'),
    obtenirLangueDefaut: () => client.obtenir<Langue>('/langues/defaut'),
    creerLangue: (corps: CorpsLangue) => client.creer<Langue>('/admin/langues', corps),
    mettreAJourLangue: (id: number, corps: CorpsLangue) =>
      client.remplacer<Langue>(`/admin/langues/${id}`, corps),
    definirLangueDefaut: (id: number) =>
      client.modifier<Langue>(`/admin/langues/${id}/definir-defaut`, {}),
  };
}
