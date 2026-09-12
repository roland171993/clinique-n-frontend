'use client';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { Chargement, Alerte, Bouton } from '@clinique-n/ui';
import Link from 'next/link';
import { useMonPanier, useSupprimerArticlePanier } from '@/hooks/use-panier';

export default function PagePanier() {
  const { data: panier, isLoading, isError } = useMonPanier();
  const { mutate: supprimerArticle, isPending: suppressionEnCours } = useSupprimerArticlePanier();

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Mon Panier</h1>
          <p className="text-muted-foreground">Articles ajoutés à votre panier</p>
        </div>

        {isLoading ? (
          <Chargement texte="Chargement du panier..." />
        ) : isError ? (
          <Alerte variante="destructif"><p>Impossible de charger votre panier. Connectez-vous pour continuer.</p></Alerte>
        ) : !panier || panier.items.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <ShoppingCart className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p className="text-lg font-medium">Votre panier est vide</p>
            <Link href="/boutique" className="text-sm text-primary hover:underline mt-2 inline-block">
              Parcourir la boutique →
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-3">
              {panier.items.map((article) => (
                <div key={article.id} className="rounded-xl border bg-card p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-14 w-14 rounded-lg bg-primary/5 flex items-center justify-center shrink-0 overflow-hidden">
                      {article.product_image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={article.product_image} alt={article.nom_produit ?? ''} className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-xl">🛍️</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{article.nom_produit ?? `Produit #${article.id_produit}`}</p>
                      <p className="text-xs text-muted-foreground">
                        Qté {article.quantite} × {Number(article.prix_unitaire).toLocaleString('fr-FR')} FCFA
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm font-semibold">
                      {Number(article.sous_total).toLocaleString('fr-FR')} FCFA
                    </span>
                    <Bouton
                      variante="fantome"
                      taille="icone"
                      title="Retirer du panier"
                      disabled={suppressionEnCours}
                      onClick={() => supprimerArticle(article.id_produit)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Bouton>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border bg-card p-6 h-fit space-y-4">
              <h2 className="font-semibold">Résumé</h2>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Articles</span>
                <span>{panier.item_count}</span>
              </div>
              <div className="flex items-center justify-between border-t pt-3 font-semibold">
                <span>Total</span>
                <span className="text-primary">{Number(panier.total).toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
