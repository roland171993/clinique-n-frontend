import type { ClientApi } from '../client';
import type { CorpsDevise, Devise } from '@clinique-n/types';

/**
 * Service Devises — reflète python-api/app/modules/devise/api/routeur.py.
 * Pas de route DELETE côté backend : seules la création, la mise à jour et
 * la définition par défaut sont supportées côté admin.
 */
export function creerServiceDevises(client: ClientApi) {
  return {
    listerDevises: () => client.obtenir<Devise[]>('/devises'),
    obtenirDeviseDefaut: () => client.obtenir<Devise>('/devises/defaut'),
    creerDevise: (corps: CorpsDevise) => client.creer<Devise>('/admin/devises', corps),
    mettreAJourDevise: (id: number, corps: CorpsDevise) =>
      client.remplacer<Devise>(`/admin/devises/${id}`, corps),
    definirDeviseDefaut: (id: number) =>
      client.modifier<Devise>(`/admin/devises/${id}/definir-defaut`, {}),
  };
}
