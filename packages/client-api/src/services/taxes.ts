import type { ClientApi } from '../client';
import type { CorpsTaxe, Taxe } from '@clinique-n/types';

/** Service Taxes — reflète python-api/app/modules/taxe/api/routeur.py. */
export function creerServiceTaxes(client: ClientApi) {
  return {
    listerTaxes: () => client.obtenir<Taxe[]>('/taxes'),
    obtenirTaxeDefaut: () => client.obtenir<Taxe>('/taxes/default'),
    creerTaxe: (corps: CorpsTaxe) => client.creer<Taxe>('/admin/taxes', corps),
    mettreAJourTaxe: (id: number, corps: CorpsTaxe) =>
      client.remplacer<Taxe>(`/admin/taxes/${id}`, corps),
    definirTaxeDefaut: (id: number) =>
      client.modifier<Taxe>(`/admin/taxes/${id}/definir-defaut`, {}),
    supprimerTaxe: (id: number) => client.supprimer<void>(`/admin/taxes/${id}`),
  };
}
