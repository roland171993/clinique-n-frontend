'use client';
// Grille de résultats de cliniques avec TanStack Query — données réelles (GET /cliniques)
import { useState } from 'react';
import { useListeCliniques } from '@/hooks/use-cliniques';
import { CarteClinique } from './carte-clinique';
import { Chargement, Alerte, Pagination } from '@clinique-n/ui';

interface PropsGrilleCliniques {
  recherche?: string;
}

export function GrilleCliniques({ recherche }: PropsGrilleCliniques) {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useListeCliniques({
    page,
    per_page: 9,
    search: recherche || undefined,
  });

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="rounded-2xl border bg-card animate-pulse h-72" />
        ))}
      </div>
    );
  }

  if (isError) {
    return <Alerte variante="destructif"><p>Impossible de charger les cliniques. Veuillez réessayer.</p></Alerte>;
  }

  if (!data?.data.length) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg font-medium">Aucune clinique trouvée</p>
        <p className="text-sm mt-1">Essayez d&apos;autres critères de recherche</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{data.total} clinique(s) trouvée(s)</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.data.map((clinique) => (
          <CarteClinique
            key={clinique.id}
            id={clinique.id}
            nom={clinique.nom}
            description={clinique.description}
            adresse={clinique.adresse}
            telephone={clinique.telephone}
            siteWeb={clinique.site_web}
            estActif={clinique.est_actif}
            estMisEnAvant={clinique.est_mis_en_avant}
          />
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
