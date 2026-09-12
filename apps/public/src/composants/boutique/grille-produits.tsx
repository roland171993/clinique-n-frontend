'use client';
// Grille de produits de la boutique avec TanStack Query — données réelles (GET /produits)
import { useState } from 'react';
import { useListeProduits } from '@/hooks/use-produits';
import { CarteProduit } from './carte-produit';
import { Chargement, Alerte, Pagination } from '@clinique-n/ui';

interface PropsGrilleProduits {
  recherche?: string;
}

export function GrilleProduits({ recherche }: PropsGrilleProduits) {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useListeProduits({
    page,
    per_page: 12,
    search: recherche || undefined,
  });

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="rounded-2xl border bg-card h-64 animate-pulse" />
        ))}
      </div>
    );
  }

  if (isError) {
    return <Alerte variante="destructif"><p>Impossible de charger les produits. Veuillez réessayer.</p></Alerte>;
  }

  if (!data?.data.length) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg font-medium">Aucun produit trouvé</p>
        <p className="text-sm mt-1">Revenez plus tard, de nouveaux produits arrivent bientôt</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{data.total} produit(s) trouvé(s)</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.data.map((produit) => (
          <CarteProduit key={produit.id} produit={produit} />
        ))}
      </div>

      {data.total_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.total_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
