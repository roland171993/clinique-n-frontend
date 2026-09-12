'use client';
// Résumé des revenus du médecin — GET /medecin/revenus/resume (totaux agrégés).
// Le backend ne fournit pas de série temporelle par période : pas de graphique
// d'évolution ici, seulement les totaux réels (RDV, brut, commissions, net).
import { Carte, ContenuCarte, EnteteCarte, TitreCarte, Chargement, Alerte } from '@clinique-n/ui';
import { useResumeRevenus } from '@/hooks/use-revenus';

const formateurMontant = (v: number) =>
  v.toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export function GraphiqueRevenusMedecin() {
  const { data, isLoading, isError } = useResumeRevenus();

  return (
    <Carte>
      <EnteteCarte>
        <TitreCarte>Résumé de mes revenus</TitreCarte>
      </EnteteCarte>
      <ContenuCarte>
        {isLoading && (
          <div className="h-24 flex items-center justify-center">
            <Chargement />
          </div>
        )}
        {isError && (
          <Alerte variante="destructif">
            <p>Erreur de chargement des revenus.</p>
          </Alerte>
        )}
        {data && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Rendez-vous</p>
              <p className="text-2xl font-bold">{data.total_rdv}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Montant brut</p>
              <p className="text-2xl font-bold">{formateurMontant(data.montant_brut)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Commissions</p>
              <p className="text-lg font-semibold text-muted-foreground">
                - {formateurMontant(data.total_commissions)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Net</p>
              <p className="text-lg font-semibold text-green-600">
                {formateurMontant(data.montant_net)}
              </p>
            </div>
          </div>
        )}
      </ContenuCarte>
    </Carte>
  );
}
