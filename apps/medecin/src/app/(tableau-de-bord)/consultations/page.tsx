'use client';
import { useState } from 'react';
import { useConsultationsMedecin } from '@/hooks/use-consultations';
import {
  Chargement, Carte, ContenuCarte, EnteteCarte, TitreCarte, Bouton, Alerte,
} from '@clinique-n/ui';
import { FormulaireConsultation } from '@/composants/consultation/formulaire-consultation';
import { Plus, ClipboardList } from 'lucide-react';

export default function PageConsultations() {
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [rdvIdSelectionne] = useState<number | null>(null);
  const { data, isLoading, isError } = useConsultationsMedecin({ page: 1, taille_page: 10 });

  if (isLoading) return <Chargement texte="Chargement des consultations..." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Consultations</h1>
          <p className="text-muted-foreground">Dossiers médicaux chiffrés AES-256</p>
        </div>
        <Bouton onClick={() => setAfficherFormulaire(true)}>
          <Plus className="h-4 w-4" /> Nouvelle consultation
        </Bouton>
      </div>

      {afficherFormulaire && rdvIdSelectionne && (
        <Carte>
          <EnteteCarte>
            <TitreCarte>Nouvelle consultation</TitreCarte>
          </EnteteCarte>
          <ContenuCarte>
            <FormulaireConsultation
              rendezVousId={rdvIdSelectionne}
              onSucces={() => setAfficherFormulaire(false)}
              onAnnuler={() => setAfficherFormulaire(false)}
            />
          </ContenuCarte>
        </Carte>
      )}

      {!afficherFormulaire && (
        <div className="rounded-xl border bg-card p-6">
          {isError && (
            <Alerte variante="destructif" className="mb-4">
              <p>Erreur de chargement.</p>
            </Alerte>
          )}
          {data?.donnees.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ClipboardList className="h-10 w-10 mx-auto mb-3" />
              <p>Aucune consultation enregistrée</p>
            </div>
          ) : (
            <div className="space-y-3">
              {data?.donnees.map((consultation) => (
                <div
                  key={consultation.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium">Consultation #{consultation.id}</p>
                    <p className="text-xs text-muted-foreground">
                      Patient #{consultation.patient_id} ·{' '}
                      {new Date(consultation.created_at).toLocaleDateString('fr-FR')}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Motif : {consultation.motif}
                    </p>
                  </div>
                  <Bouton variante="contour" taille="petit">
                    Voir le dossier
                  </Bouton>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
