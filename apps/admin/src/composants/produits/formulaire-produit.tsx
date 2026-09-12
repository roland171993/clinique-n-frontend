'use client';
// Formulaire de création/édition d'un produit — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import { getSession } from 'next-auth/react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { ProduitListe, ProduitDetail, CategorieProduit } from '@clinique-n/client-api';
import { ClientApiError } from '@clinique-n/client-api';
import {
  useCreerProduit, useMettreAJourProduit, useListeCategoriesProduits, useCreerCategorieProduit,
} from '@/hooks/use-produits';

interface PropsFormulaireProduit {
  ouvert: boolean;
  onFermer: () => void;
  produit?: ProduitListe | ProduitDetail | null | undefined;
}

function slugifier(texte: string): string {
  return texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Aplatit l'arbre de catégories en une liste plate (avec indentation par profondeur). */
function aplatirCategories(
  categories: CategorieProduit[],
  profondeur = 0,
): Array<{ id: number; libelle: string }> {
  return categories.flatMap((cat) => [
    { id: cat.id, libelle: `${'— '.repeat(profondeur)}${cat.nom}` },
    ...aplatirCategories(cat.children, profondeur + 1),
  ]);
}

const ETAT_INITIAL = {
  nom: '', identifiant_url: '', short_description: '', prix: '', prix_remise: '',
  quantite_stock: '0', id_categorie: '', est_actif: true,
};

export function FormulaireProduit({ ouvert, onFermer, produit }: PropsFormulaireProduit) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [slugModifieManuellement, setSlugModifieManuellement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [nouvelleCategorie, setNouvelleCategorie] = useState('');
  const [creationCategorieOuverte, setCreationCategorieOuverte] = useState(false);

  const { data: categories, isLoading: chargementCategories } = useListeCategoriesProduits();
  const { mutate: creerCategorie, isPending: creationCategorieEnCours } = useCreerCategorieProduit();
  const { mutate: creer, isPending: creationEnCours } = useCreerProduit();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourProduit();
  const enCours = creationEnCours || majEnCours;

  const categoriesAplaties = aplatirCategories(categories ?? []);

  useEffect(() => {
    if (ouvert) {
      if (produit) {
        setChamps({
          nom: produit.nom,
          identifiant_url: produit.identifiant_url,
          short_description: produit.short_description ?? '',
          prix: produit.prix,
          prix_remise: produit.prix_remise ?? '',
          quantite_stock: String(produit.quantite_stock),
          id_categorie: 'id_categorie' in produit ? String(produit.id_categorie) : '',
          est_actif: produit.est_actif,
        });
        setSlugModifieManuellement(true);
      } else {
        setChamps(ETAT_INITIAL);
        setSlugModifieManuellement(false);
      }
      setErreur(null);
      setNouvelleCategorie('');
      setCreationCategorieOuverte(false);
    }
  }, [ouvert, produit]);

  function gererChangementNom(nom: string) {
    setChamps((c) => ({
      ...c,
      nom,
      identifiant_url: slugModifieManuellement ? c.identifiant_url : slugifier(nom),
    }));
  }

  function gererCreationCategorie() {
    const nom = nouvelleCategorie.trim();
    if (!nom) return;
    creerCategorie(
      { nom, identifiant_url: slugifier(nom) },
      {
        onSuccess: (cat) => {
          setChamps((c) => ({ ...c, id_categorie: String(cat.id) }));
          setNouvelleCategorie('');
          setCreationCategorieOuverte(false);
        },
        onError: (err) => {
          setErreur(err instanceof ClientApiError ? err.message : 'Impossible de créer la catégorie.');
        },
      },
    );
  }

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    if (!champs.nom.trim() || !champs.identifiant_url.trim()) {
      setErreur('Le nom et l\'identifiant URL sont requis.');
      return;
    }
    if (!champs.id_categorie) {
      setErreur('Veuillez sélectionner (ou créer) une catégorie.');
      return;
    }
    if (!champs.prix || Number(champs.prix) <= 0) {
      setErreur('Le prix doit être supérieur à 0.');
      return;
    }

    const corpsCommun = {
      id_categorie: Number(champs.id_categorie),
      nom: champs.nom.trim(),
      identifiant_url: champs.identifiant_url.trim(),
      short_description: champs.short_description.trim() || undefined,
      prix: Number(champs.prix),
      prix_remise: champs.prix_remise ? Number(champs.prix_remise) : undefined,
      quantite_stock: champs.quantite_stock ? Number(champs.quantite_stock) : 0,
      est_actif: champs.est_actif,
    };

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    if (produit) {
      mettreAJour(
        { id: produit.id, corps: corpsCommun },
        { onSuccess: surSucces, onError: surErreur },
      );
    } else {
      // NOTE : le hook useSession() peut renvoyer une session non encore hydratée
      // au moment de la soumission — on interroge la session à la demande via
      // getSession() (identique au mécanisme utilisé par le client API pour le jeton).
      const session = await getSession();
      const idPrestataire = session?.utilisateur?.id;
      if (!idPrestataire) {
        setErreur('Impossible de déterminer le prestataire (session introuvable).');
        return;
      }
      creer(
        { ...corpsCommun, id_prestataire: idPrestataire },
        { onSuccess: surSucces, onError: surErreur },
      );
    }
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogueTitre>{produit ? 'Modifier le produit' : 'Nouveau produit'}</DialogueTitre>
        <DialogueDescription>
          {produit
            ? `Mise à jour de « ${produit.nom} »`
            : 'Ajoutez un nouveau produit au catalogue.'}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && (
            <Alerte variante="destructif"><p>{erreur}</p></Alerte>
          )}

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Nom *"
              value={champs.nom}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => gererChangementNom(e.target.value)}
              required
            />
            <ChampSaisie
              etiquette="Identifiant URL (slug) *"
              value={champs.identifiant_url}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setSlugModifieManuellement(true);
                setChamps((c) => ({ ...c, identifiant_url: e.target.value }));
              }}
              messageAide="Généré automatiquement à partir du nom, modifiable"
              required
            />
          </div>

          <ChampSaisie
            etiquette="Description courte"
            value={champs.short_description}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, short_description: e.target.value }))}
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Catégorie *</label>
            {chargementCategories ? (
              <p className="text-xs text-muted-foreground">Chargement des catégories...</p>
            ) : categoriesAplaties.length === 0 ? (
              <p className="text-xs text-muted-foreground">Aucune catégorie disponible — créez-en une ci-dessous.</p>
            ) : (
              <select
                value={champs.id_categorie}
                onChange={(e) => setChamps((c) => ({ ...c, id_categorie: e.target.value }))}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">Sélectionner une catégorie</option>
                {categoriesAplaties.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.libelle}</option>
                ))}
              </select>
            )}

            {!creationCategorieOuverte ? (
              <Bouton
                type="button"
                variante="lien"
                className="self-start px-0 h-auto py-1 text-xs"
                onClick={() => setCreationCategorieOuverte(true)}
              >
                + Créer une nouvelle catégorie
              </Bouton>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Nom de la nouvelle catégorie"
                  value={nouvelleCategorie}
                  onChange={(e) => setNouvelleCategorie(e.target.value)}
                  className="flex h-9 flex-1 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
                <Bouton
                  type="button"
                  variante="contour"
                  taille="petit"
                  disabled={creationCategorieEnCours || !nouvelleCategorie.trim()}
                  onClick={gererCreationCategorie}
                >
                  {creationCategorieEnCours ? 'Création...' : 'Ajouter'}
                </Bouton>
                <Bouton type="button" variante="fantome" taille="petit" onClick={() => setCreationCategorieOuverte(false)}>
                  Annuler
                </Bouton>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <ChampSaisie
              etiquette="Prix *"
              type="number"
              step="0.01"
              min="0.01"
              value={champs.prix}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, prix: e.target.value }))}
              required
            />
            <ChampSaisie
              etiquette="Prix remisé"
              type="number"
              step="0.01"
              min="0"
              value={champs.prix_remise}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, prix_remise: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Stock"
              type="number"
              min="0"
              value={champs.quantite_stock}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, quantite_stock: e.target.value }))}
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <input
              type="checkbox"
              checked={champs.est_actif}
              onChange={(e) => setChamps((c) => ({ ...c, est_actif: e.target.checked }))}
              className="h-4 w-4 rounded border-input"
            />
            Produit actif
          </label>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : produit ? 'Enregistrer' : 'Créer le produit'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
