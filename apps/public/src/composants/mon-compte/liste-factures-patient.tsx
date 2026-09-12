'use client';

import { useState } from 'react';
import { getSession } from 'next-auth/react';
import { useMesFactures } from '@/hooks/use-factures-patient';
import { Chargement, Alerte, Badge, Pagination, Bouton } from '@clinique-n/ui';
import { Receipt, Download } from 'lucide-react';
import type { StatutFacture } from '@clinique-n/types';

const libellesStatuts: Record<StatutFacture, string> = {
  draft: 'Brouillon',
  issued: 'Émise',
  paid: 'Payée',
  cancelled: 'Annulée',
};

const urlApiBase = process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000';
const versionApi = process.env.NEXT_PUBLIC_VERSION_API ?? 'api';

/** Télécharge la facture (route protégée par JWT) en récupérant le blob puis en déclenchant l'enregistrement local. */
async function telechargerFacture(idFacture: number, reference: string) {
  const session = await getSession();
  const jeton = session?.utilisateur?.jetonAcces;
  if (!jeton) return;

  const reponse = await fetch(`${urlApiBase}/${versionApi}/factures/${idFacture}/telecharger`, {
    headers: { Authorization: `Bearer ${jeton}` },
  });
  if (!reponse.ok) return;

  const blob = await reponse.blob();
  const extension = blob.type === 'application/pdf' ? 'pdf' : 'html';
  const urlBlob = URL.createObjectURL(blob);
  const lien = document.createElement('a');
  lien.href = urlBlob;
  lien.download = `${reference}.${extension}`;
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  URL.revokeObjectURL(urlBlob);
}

export function ListeFacturesPatient() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useMesFactures({ page, per_page: 10 });

  if (isLoading) return <Chargement texte="Chargement de vos factures..." />;
  if (isError) return <Alerte variante="destructif"><p>Impossible de charger vos factures.</p></Alerte>;

  if (data?.data.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Receipt className="h-10 w-10 mx-auto mb-3 opacity-30" />
        <p>Aucune facture pour le moment</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {data?.data.map((facture) => (
          <div key={facture.id} className="rounded-2xl border bg-card p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg shrink-0">
                🧾
              </div>
              <div>
                <p className="text-sm font-semibold">{facture.reference}</p>
                <p className="text-xs text-muted-foreground">
                  Émise le {new Date(facture.created_at).toLocaleDateString('fr-FR', { dateStyle: 'long' })}
                </p>
                <p className="text-xs font-semibold text-primary mt-0.5">{facture.total} XAF</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Badge
                variante={
                  facture.statut === 'paid' ? 'succes' :
                  facture.statut === 'cancelled' ? 'destructif' : 'avertissement'
                }
              >
                {libellesStatuts[facture.statut]}
              </Badge>
              <Bouton
                variante="fantome"
                taille="icone"
                onClick={() => telechargerFacture(facture.id, facture.reference)}
                title="Télécharger la facture"
              >
                <Download className="h-4 w-4" />
              </Bouton>
            </div>
          </div>
        ))}
      </div>

      {data && data.total_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.total_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
