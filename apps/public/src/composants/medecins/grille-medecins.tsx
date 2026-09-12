'use client';
// Grille de résultats de médecins avec TanStack Query — données réelles (GET /medecins)
import { useState } from 'react';
import { useRechercheMedecins } from '@/hooks/use-recherche-medecins';
import { CarteMedecin } from './carte-medecin';
import { Chargement, Alerte, Pagination } from '@clinique-n/ui';

interface PropsGrilleMedecins {
  specialite?: string;
  cliniqueId?: number;
}

export function GrilleMedecins({ specialite, cliniqueId }: PropsGrilleMedecins) {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useRechercheMedecins({
    page,
    per_page: 9,
    specialite: specialite || undefined,
    id_clinique: cliniqueId,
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

  if (!data?.data.length) {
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
        {data.data.map((medecin) => (
          <CarteMedecin
            key={medecin.id}
            id={medecin.id}
            idUtilisateur={medecin.id_utilisateur}
            specialite={medecin.specialite}
            qualification={medecin.qualification}
            anneesExperience={medecin.annees_experience}
            honorairesConsultation={medecin.honoraires_consultation}
            noteMoyenne={medecin.note_moyenne}
            estDisponible={medecin.est_disponible}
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
