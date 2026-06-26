'use client';
// Grille de résultats de médecins avec TanStack Query
import { useRechercheMedecins } from '@/hooks/use-recherche-medecins';
import { CarteMedecin } from './carte-medecin';
import { Chargement, Alerte, Pagination } from '@clinique-n/ui';
import { useState } from 'react';

interface PropsGrilleMedecins {
  specialite?: string;
  ville?: string;
  cliniqueId?: number;
}

export function GrilleMedecins({ specialite, ville, cliniqueId }: PropsGrilleMedecins) {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useRechercheMedecins({
    page,
    taille_page: 9,
    specialite,
    ville,
    clinique_id: cliniqueId,
  });

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="rounded-2xl border bg-card p-5 animate-pulse h-52" />
        ))}
      </div>
    );
  }

  if (isError) {
    return <Alerte variante="destructif"><p>Impossible de charger les médecins. Veuillez réessayer.</p></Alerte>;
  }

  if (!data?.donnees.length) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg font-medium">Aucun médecin trouvé</p>
        <p className="text-sm mt-1">Essayez d&apos;autres critères de recherche</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{data.total} médecin(s) trouvé(s)</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.donnees.map((medecin) => (
          <CarteMedecin
            key={medecin.id}
            id={medecin.id}
            nom={medecin.nom}
            prenom={medecin.prenom}
            specialite={medecin.specialite}
            noteMoyenne={medecin.note_moyenne}
            nombreAvis={medecin.nombre_avis}
            disponibleAujourdhui={medecin.est_actif}
            services={medecin.services}
          />
        ))}
      </div>

      {data.nombre_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.nombre_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
