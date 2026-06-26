'use client';
// Liste des patients avec TanStack Query + pagination + recherche
import { useState } from 'react';
import { useListePatients, useChangerStatutPatient } from '@/hooks/use-patients';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination,
  Bouton,
} from '@clinique-n/ui';
import { Search, UserCheck, UserX, Eye } from 'lucide-react';
import type { ProfilUtilisateur } from '@clinique-n/types';

export function ListePatients() {
  const [page, setPage] = useState(1);
  const [recherche, setRecherche] = useState('');
  const [statut, setStatut] = useState<string | undefined>(undefined);

  const { data, isLoading, isError } = useListePatients({
    page,
    taille_page: 15,
    recherche: recherche || undefined,
    statut,
  });
  const { mutate: changerStatut, isPending: changementEnCours } = useChangerStatutPatient();

  if (isLoading) return <Chargement texte="Chargement des patients..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des patients.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-lg border bg-background px-3 flex-1 min-w-52">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="search"
            placeholder="Rechercher un patient..."
            value={recherche}
            onChange={(e) => { setRecherche(e.target.value); setPage(1); }}
            className="flex-1 py-2 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <select
          value={statut ?? ''}
          onChange={(e) => { setStatut(e.target.value || undefined); setPage(1); }}
          className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="">Tous les statuts</option>
          <option value="actif">Actifs</option>
          <option value="suspendu">Suspendus</option>
          <option value="en_attente">En attente</option>
        </select>
        <span className="text-sm text-muted-foreground self-center">
          {data?.total ?? 0} patient(s)
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Patient', 'Email', 'Téléphone', 'Statut', 'Inscription', 'Actions'].map((col) => (
                <th
                  key={col}
                  className="h-10 px-4 text-left align-middle text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </RangeeTableau>
          </EnTeteTableau>
          <tbody>
            {data?.donnees.length === 0 ? (
              <RangeeTableau>
                <CelluleTableau colSpan={6} className="text-center py-12 text-muted-foreground">
                  Aucun patient trouvé
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.donnees.map((patient: ProfilUtilisateur) => (
                <RangeeTableau key={patient.id}>
                  <CelluleTableau>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {patient.prenom[0]}{patient.nom[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{patient.prenom} {patient.nom}</p>
                        <p className="text-xs text-muted-foreground">#{patient.id}</p>
                      </div>
                    </div>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{patient.email}</CelluleTableau>
                  <CelluleTableau className="text-sm">{patient.telephone ?? '—'}</CelluleTableau>
                  <CelluleTableau>
                    <Badge
                      variante={
                        patient.statut === 'actif'
                          ? 'succes'
                          : patient.statut === 'suspendu'
                          ? 'destructif'
                          : 'avertissement'
                      }
                    >
                      {patient.statut === 'actif'
                        ? 'Actif'
                        : patient.statut === 'suspendu'
                        ? 'Suspendu'
                        : 'En attente'}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm text-muted-foreground">
                    {new Date(patient.date_creation).toLocaleDateString('fr-FR')}
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton variante="fantome" taille="icone" title="Voir le profil">
                        <Eye className="h-4 w-4" />
                      </Bouton>
                      {patient.statut === 'actif' ? (
                        <Bouton
                          variante="fantome"
                          taille="icone"
                          title="Suspendre le compte"
                          disabled={changementEnCours}
                          onClick={() => changerStatut({ id: patient.id, statut: 'suspendu' })}
                        >
                          <UserX className="h-4 w-4 text-destructive" />
                        </Bouton>
                      ) : (
                        <Bouton
                          variante="fantome"
                          taille="icone"
                          title="Activer le compte"
                          disabled={changementEnCours}
                          onClick={() => changerStatut({ id: patient.id, statut: 'actif' })}
                        >
                          <UserCheck className="h-4 w-4 text-green-600" />
                        </Bouton>
                      )}
                    </div>
                  </CelluleTableau>
                </RangeeTableau>
              ))
            )}
          </tbody>
        </Tableau>
      </div>

      {data && data.nombre_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.nombre_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
