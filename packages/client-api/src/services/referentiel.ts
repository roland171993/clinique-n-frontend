import type { ClientApi } from '../client';
import type { Pays, Region, Ville, ArticleBlog, QuestionFaq, PageStatique, Slider, ReponsePagee, ParametresPagination } from '@clinique-n/types';

export function creerServiceReferentiel(client: ClientApi) {
  return {
    obtenirPays: () => client.obtenir<Pays[]>('/geo/pays'),
    obtenirRegions: (paysId: number) => client.obtenir<Region[]>(`/geo/pays/${paysId}/regions`),
    obtenirVilles: (regionId: number) => client.obtenir<Ville[]>(`/geo/regions/${regionId}/villes`),
    listerArticlesBlog: (p: ParametresPagination) => client.obtenir<ReponsePagee<ArticleBlog>>('/blog/articles', p),
    obtenirArticleBlog: (slug: string) => client.obtenir<ArticleBlog>(`/blog/articles/${slug}`),
    listerFaq: () => client.obtenir<QuestionFaq[]>('/faq'),
    obtenirPage: (slug: string) => client.obtenir<PageStatique>(`/pages/${slug}`),
    obtenirSliders: () => client.obtenir<Slider[]>('/sliders'),
  };
}
