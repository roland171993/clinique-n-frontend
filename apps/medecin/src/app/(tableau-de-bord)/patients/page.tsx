'use client';

import Link from 'next/link';
import { useMesPatients } from '@/hooks/use-patients';
import { Chargement, Alerte } from '@clinique-n/ui';
import { Users } from 'lucide-react';

const LIBELLES_STATUT: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmé',
  completed: 'Terminé',
  cancelled: 'Annulé',
  no_show: 'Absent',
};

export default function PagePatients() {
  const { data, isLoading, isError } = useMesPatients({ page: 1, taille_page: 50 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mes Patients</h1>
        <p className="text-muted-foreground">
          Patients ayant eu un rendez-vous avec vous — accès aux signes vitaux et consultations
        </p>
      </div>

      {isLoading && <Chargement texte="Chargement des patients..." />}

      {isError && (
        <Alerte variante="destructif">
          <p>Erreur de chargement des patients.</p>
        </Alerte>
      )}

      {!isLoading && !isError && (data?.data.length ?? 0) === 0 && (
        <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex flex-col items-center justify-center gap-2">
          <Users className="h-8 w-8" />
          <p>Aucun patient pour le moment.</p>
        </div>
      )}

      {!isLoading && !isError && (data?.data.length ?? 0) > 0 && (
        <div className="rounded-xl border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Patient</th>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Rendez-vous</th>
                <th className="px-4 py-3 font-medium">Dernier RDV</th>
                <th className="px-4 py-3 font-medium">Statut</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data?.data.map((patient) => (
                <tr key={patient.id_patient} className="hover:bg-accent/40 transition-colors">
                  <td className="px-4 py-3 font-medium">{patient.nom}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {patient.courriel}
                    {patient.telephone ? ` · ${patient.telephone}` : ''}
                  </td>
                  <td className="px-4 py-3">{patient.nombre_rdv}</td>
                  <td className="px-4 py-3">
                    {new Date(patient.dernier_rdv).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-4 py-3">
                    {LIBELLES_STATUT[patient.dernier_statut] ?? patient.dernier_statut}
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <Link
                      href={`/signes-vitaux?patient=${patient.id_patient}`}
                      className="text-primary hover:underline"
                    >
                      Signes vitaux
                    </Link>
                    <Link
                      href={`/consultations?patient=${patient.id_patient}`}
                      className="text-primary hover:underline"
                    >
                      Consultations
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
