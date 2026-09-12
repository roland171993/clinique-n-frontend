// Client API Clinique N — Point d'entrée
export { creerClientApi, ClientApiError } from './client';
export { creerServiceAuthentification } from './services/authentification';
export { creerServiceRendezVous } from './services/rendez-vous';
export { creerServicePatients } from './services/patients';
export { creerServiceMedecins } from './services/medecins';
export type {
  ParametresListeMedecins,
  CorpsCreationMedecin,
} from './services/medecins';
export { creerServiceCliniques } from './services/cliniques';
export { creerServiceServices } from './services/services';
export type { ServiceOffert, ParametresListeServices } from './services/services';
export type {
  Clinique,
  ParametresListeCliniques,
  CorpsCreationClinique,
  CorpsMiseAJourClinique,
} from './services/cliniques';
export { creerServiceConsultations } from './services/consultations';
export { creerServiceFactures } from './services/factures';
export { creerServicePortefeuille } from './services/portefeuille';
export type { Portefeuille, TransactionPortefeuille } from './services/portefeuille';
export { creerServiceBlog } from './services/blog';
export type { CategorieBlog, ArticleBlog, ArticleBlogDetail, CorpsArticleBlog } from './services/blog';
export { creerServiceFaq } from './services/faq';
export type { QuestionFrequente, CorpsFaq } from './services/faq';
export { creerServicePromotions } from './services/promotions';
export type { Promotion, CorpsPromotion } from './services/promotions';
export { creerServiceReferentiel } from './services/referentiel';
export { creerServiceLangues } from './services/langues';
export { creerServiceDevises } from './services/devises';
export { creerServiceTaxes } from './services/taxes';
export { creerServiceParametres } from './services/parametres';
export { creerServiceProduits } from './services/produits';
export type {
  ProduitListe,
  ProduitDetail,
  CategorieProduit,
  ImageProduit,
  Panier,
  ArticlePanier,
  ParametresListeProduits,
  CorpsCreationProduit,
  CorpsMiseAJourProduit,
  CorpsCreationCategorieProduit,
} from './services/produits';
