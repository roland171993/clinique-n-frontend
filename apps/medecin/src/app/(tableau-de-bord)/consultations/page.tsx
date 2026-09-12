'use client';
import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useConsultationsMedecin } from '@/hooks/use-consultations';
import {
  Chargement, Carte, ContenuCarte, EnteteCarte, TitreCarte, Bouton, Alerte,
} from '@clinique-n/ui';
import { FormulaireConsultation } from '@/composants/consultation/formulaire-consultation';
import { Plus, ClipboardList } from 'lucide-react';

const LIBELLES_STATUT: Record<string, string> = {
  open: 'En cours',
  closed: 'Clôturée',
};

function PageConsultationsContenu() {
  const params = useSearchParams();
  const router = useRouter();
  const patientPreselectionne = params.get('patient');
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const { data, isLoading, isError } = useConsultationsMedecin({ page: 1, taille_page: 20 });

  const consultations = patientPreselectionne
    ? data?.data.filter((c) => c.id_patient === Number(patientPreselectionne))
    : data?.data;

  if (isLoading) return <Chargement texte="Chargement des consultations..." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Consultations</h1>
          <p className="text-muted-foreground">Dossiers médicaux de vos patients</p>
        </div>
        <Bouton onClick={() => setAfficherFormulaire(true)}>
          <Plus className="h-4 w-4" /> Nouvelle consultation
        </Bouton>
      </div>

      {afficherFormulaire && (
        <Carte>
          <EnteteCarte>
            <TitreCarte>Nouvelle consultation</TitreCarte>
          </EnteteCarte>
          <ContenuCarte>
            <FormulaireConsultation
              {...(patientPreselectionne ? { idPatientInitial: Number(patientPreselectionne) } : {})}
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
          {(consultations?.length ?? 0) === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ClipboardList className="h-10 w-10 mx-auto mb-3" />
              <p>Aucune consultation enregistrée</p>
            </div>
          ) : (
            <div className="space-y-3">
              {consultations?.map((consultation) => (
                <div
                  key={consultation.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => router.push(`/consultations/${consultation.id}`)}
                  onKeyDown={(e) => { if (e.key === 'Enter') router.push(`/consultations/${consultation.id}`); }}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium">Consultation #{consultation.id}</p>
                    <p className="text-xs text-muted-foreground">
                      Patient #{consultation.id_patient} ·{' '}
                      {new Date(consultation.date_consultation).toLocaleDateString('fr-FR')}
                      {' · '}
                      {LIBELLES_STATUT[consultation.statut] ?? consultation.statut}
                    </p>
                    {consultation.motif_principal && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Motif : {consultation.motif_principal}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function PageConsultations() {
  return (
    <Suspense fallback={<Chargement texte="Chargement..." />}>
      <PageConsultationsContenu />
    </Suspense>
  );
}
