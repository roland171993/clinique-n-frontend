'use client';
// Formulaire de création/édition d'un article de blog — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { ArticleBlog } from '@clinique-n/client-api';
import { ClientApiError, creerServiceBlog } from '@clinique-n/client-api';
import { useCreerArticle, useMettreAJourArticle, useCategoriesBlog } from '@/hooks/use-blog';
import { creerClientApiClient } from '@/lib/api';

interface PropsFormulaireArticle {
  ouvert: boolean;
  onFermer: () => void;
  article?: ArticleBlog | null | undefined;
}

const ETAT_INITIAL = {
  titre: '', identifiant_url: '', extrait: '', contenu: '', id_categorie: '',
  miniature: '', est_publie: false,
};

export function FormulaireArticle({ ouvert, onFermer, article }: PropsFormulaireArticle) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [erreur, setErreur] = useState<string | null>(null);

  const { data: categories } = useCategoriesBlog();
  const { mutate: creer, isPending: creationEnCours } = useCreerArticle();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourArticle();
  const enCours = creationEnCours || majEnCours;

  // Le détail (avec contenu complet) doit être rechargé — la liste ne le contient pas.
  const { data: detail, isFetching: detailEnCours } = useQuery({
    queryKey: ['blog-article-detail', article?.identifiant_url],
    queryFn: () => creerServiceBlog(creerClientApiClient()).obtenirArticle(article!.identifiant_url),
    enabled: ouvert && !!article,
  });

  useEffect(() => {
    if (ouvert) {
      if (article && detail) {
        setChamps({
          titre: detail.titre,
          identifiant_url: detail.identifiant_url,
          extrait: detail.extrait ?? '',
          contenu: detail.contenu,
          id_categorie: '',
          miniature: detail.miniature ?? '',
          est_publie: !!detail.publie_le,
        });
      } else if (!article) {
        setChamps(ETAT_INITIAL);
      }
      setErreur(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ouvert, article, detail]);

  function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    const corps = {
      titre: champs.titre.trim(),
      identifiant_url: champs.identifiant_url.trim(),
      extrait: champs.extrait.trim() || null,
      contenu: champs.contenu,
      id_categorie: champs.id_categorie ? Number(champs.id_categorie) : null,
      miniature: champs.miniature.trim() || null,
      est_publie: champs.est_publie,
    };

    if (article) {
      mettreAJour({ id: article.id, corps }, { onSuccess: surSucces, onError: surErreur });
      return;
    }

    creer(corps, { onSuccess: surSucces, onError: surErreur });
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogueTitre>{article ? "Modifier l'article" : 'Nouvel article'}</DialogueTitre>
        <DialogueDescription>
          {article ? `Mise à jour de l'article #${article.id}` : 'Créez un nouvel article de blog.'}
        </DialogueDescription>

        {detailEnCours ? (
          <p className="text-sm text-muted-foreground py-4">Chargement de l&apos;article...</p>
        ) : (
          <form onSubmit={soumettre} className="space-y-4">
            {erreur && <Alerte variante="destructif"><p>{erreur}</p></Alerte>}

            <div className="grid grid-cols-2 gap-4">
              <ChampSaisie
                etiquette="Titre *"
                value={champs.titre}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, titre: e.target.value }))}
                required
                minLength={3}
              />
              <ChampSaisie
                etiquette="Identifiant URL (slug) *"
                value={champs.identifiant_url}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, identifiant_url: e.target.value }))}
                messageAide="Lettres minuscules, chiffres et tirets uniquement"
                pattern="^[a-z0-9-]+$"
                required
                minLength={3}
              />
            </div>

            <ChampSaisie
              etiquette="Extrait"
              value={champs.extrait}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, extrait: e.target.value }))}
              messageAide="Court résumé affiché dans la liste des articles"
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Contenu *</label>
              <textarea
                value={champs.contenu}
                onChange={(e) => setChamps((c) => ({ ...c, contenu: e.target.value }))}
                required
                minLength={10}
                rows={10}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring font-mono text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Catégorie</label>
                <select
                  value={champs.id_categorie}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setChamps((c) => ({ ...c, id_categorie: e.target.value }))}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="">Aucune</option>
                  {categories?.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.nom}</option>
                  ))}
                </select>
              </div>
              <ChampSaisie
                etiquette="Image miniature (URL)"
                value={champs.miniature}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, miniature: e.target.value }))}
              />
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                checked={champs.est_publie}
                onChange={(e) => setChamps((c) => ({ ...c, est_publie: e.target.checked }))}
                className="h-4 w-4 rounded border-input"
              />
              Publier immédiatement
            </label>

            <DialoguePied>
              <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
                Annuler
              </Bouton>
              <Bouton type="submit" disabled={enCours}>
                {enCours ? 'Enregistrement...' : article ? 'Enregistrer' : "Créer l'article"}
              </Bouton>
            </DialoguePied>
          </form>
        )}
      </DialogueContenu>
    </Dialogue>
  );
}
