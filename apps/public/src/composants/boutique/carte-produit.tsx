'use client';
// Carte produit pour la grille de la boutique — données réelles (ProductListSchema)
import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import type { ProduitListe } from '@clinique-n/client-api';
import { useAjouterAuPanier } from '@/hooks/use-panier';

interface PropsCarteProduit {
  produit: ProduitListe;
}

export function CarteProduit({ produit }: PropsCarteProduit) {
  const { mutate: ajouter, isPending } = useAjouterAuPanier();
  const [ajoute, setAjoute] = useState(false);

  const imagePrincipale = produit.images.find((img) => img.est_principal)?.image ?? produit.images[0]?.image;

  function gererAjout() {
    ajouter(
      { idProduit: produit.id, quantite: 1 },
      {
        onSuccess: () => {
          setAjoute(true);
          setTimeout(() => setAjoute(false), 2000);
        },
      },
    );
  }

  return (
    <div className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-all hover:border-primary/30 group flex flex-col">
      <div className="h-40 bg-primary/5 flex items-center justify-center overflow-hidden">
        {imagePrincipale ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imagePrincipale} alt={produit.nom} className="h-full w-full object-cover" />
        ) : (
          <span className="text-4xl">🛍️</span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold group-hover:text-primary transition-colors">{produit.nom}</h3>
        {produit.category_name && (
          <p className="text-xs text-muted-foreground mt-0.5">{produit.category_name}</p>
        )}
        {produit.short_description && (
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{produit.short_description}</p>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div>
            {produit.prix_remise ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm line-through text-muted-foreground">
                  {Number(produit.prix).toLocaleString('fr-FR')}
                </span>
                <span className="font-semibold text-primary">
                  {Number(produit.prix_remise).toLocaleString('fr-FR')} FCFA
                </span>
              </div>
            ) : (
              <span className="font-semibold text-primary">
                {Number(produit.prix).toLocaleString('fr-FR')} FCFA
              </span>
            )}
          </div>

          <button
            onClick={gererAjout}
            disabled={isPending || produit.quantite_stock <= 0}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {ajoute ? (
              <><Check className="h-3.5 w-3.5" /> Ajouté</>
            ) : (
              <><ShoppingCart className="h-3.5 w-3.5" /> Ajouter</>
            )}
          </button>
        </div>
        {produit.quantite_stock <= 0 && (
          <p className="text-xs text-destructive mt-1">Rupture de stock</p>
        )}
      </div>
    </div>
  );
}
