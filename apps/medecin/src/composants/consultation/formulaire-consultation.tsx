'use client';
// Formulaire de création d'un dossier de consultation
// Le backend sépare l'Encounter (motif_principal, id_patient, id_rendez_vous optionnel)
// du rapport médical (symptomes/diagnostic/traitement) — voir useCréerConsultation
// qui enchaîne POST /consultations puis POST /consultations/{id}/rapport-medical.
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bouton, ChampSaisie, Alerte } from '@clinique-n/ui';
import { useCréerConsultation } from '@/hooks/use-consultations';
import { useMesPatients } from '@/hooks/use-patients';
import { Save, Loader2 } from 'lucide-react';

const schemaConsultation = z.object({
  id_patient:      z.number().positive('Sélectionnez un patient'),
  id_rendez_vous:  z.number().positive().optional(),
  motif_principal: z.string().min(5, 'Le motif doit faire au moins 5 caractères').max(200),
  symptomes:       z.string().min(10, 'Décrivez les symptômes (min. 10 caractères)').max(2000),
  diagnostic:      z.string().min(10, 'Le diagnostic doit faire au moins 10 caractères').max(2000),
  traitement:      z.string().min(10, 'Le plan de traitement doit faire au moins 10 caractères').max(2000),
  notes_complementaires: z.string().max(1000).optional(),
});

type DonneesFormulaireConsultation = z.infer<typeof schemaConsultation>;

interface PropsFormulaireConsultation {
  /** Pré-sélectionne le patient (venant de la fiche patient ou de la liste des consultations). */
  idPatientInitial?: number;
  /**
   * Pré-remplit le rendez-vous lié — legacy : l'agenda ouvre ce formulaire depuis une carte
   * de rendez-vous et ne connaît que son id, pas encore l'id_patient associé.
   */
  rendezVousId?: number;
  onSucces?: () => void;
  onAnnuler?: () => void;
}

export function FormulaireConsultation({
  idPatientInitial,
  rendezVousId,
  onSucces,
  onAnnuler,
}: PropsFormulaireConsultation) {
  const { mutate: creerConsultation, isPending, isError, error } = useCréerConsultation();
  const { data: patients, isLoading: chargementPatients } = useMesPatients({ page: 1, taille_page: 50 });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DonneesFormulaireConsultation>({
    resolver: zodResolver(schemaConsultation),
    defaultValues: {
      ...(idPatientInitial ? { id_patient: idPatientInitial } : {}),
      ...(rendezVousId ? { id_rendez_vous: rendezVousId } : {}),
    },
  });

  const soumettre = (donnees: DonneesFormulaireConsultation) => {
    creerConsultation(donnees, {
      onSuccess: () => onSucces?.(),
    });
  };

  return (
    <form onSubmit={handleSubmit(soumettre)} className="space-y-5">
      {isError && (
        <Alerte variante="destructif">
          <p className="text-sm">
            {(error as Error)?.message ?? 'Erreur lors de la création de la consultation'}
          </p>
        </Alerte>
      )}

      <div className="space-y-1.5">
        <label className="text-sm font-medium">Patient</label>
        {chargementPatients ? (
          <p className="text-xs text-muted-foreground">Chargement des patients...</p>
        ) : (
          <select
            defaultValue={idPatientInitial ?? ''}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            {...register('id_patient', { valueAsNumber: true })}
          >
            <option value="">— Choisir un patient —</option>
            {patients?.data.map((p) => (
              <option key={p.id_patient} value={p.id_patient}>
                {p.nom}
              </option>
            ))}
          </select>
        )}
        {errors.id_patient && <p className="text-xs text-destructive">{errors.id_patient.message}</p>}
      </div>

      <ChampSaisie
        etiquette="Motif de consultation"
        placeholder="Ex: Douleurs abdominales persistantes depuis 3 jours"
        messageErreur={errors.motif_principal?.message}
        {...register('motif_principal')}
      />

      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Symptômes
          <span className="ml-1 text-xs text-muted-foreground">(chiffré AES-256)</span>
        </label>
        <textarea
          rows={4}
          placeholder="Décrivez les symptômes rapportés par le patient..."
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
          {...register('symptomes')}
        />
        {errors.symptomes && <p className="text-xs text-destructive">{errors.symptomes.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Diagnostic
          <span className="ml-1 text-xs text-muted-foreground">(chiffré AES-256)</span>
        </label>
        <textarea
          rows={3}
          placeholder="Diagnostic établi..."
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
          {...register('diagnostic')}
        />
        {errors.diagnostic && <p className="text-xs text-destructive">{errors.diagnostic.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">
          Plan de traitement
          <span className="ml-1 text-xs text-muted-foreground">(chiffré AES-256)</span>
        </label>
        <textarea
          rows={4}
          placeholder="Plan de traitement prescrit..."
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
          {...register('traitement')}
        />
        {errors.traitement && (
          <p className="text-xs text-destructive">{errors.traitement.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">Notes complémentaires (optionnel)</label>
        <textarea
          rows={2}
          placeholder="Notes complémentaires..."
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
          {...register('notes_complementaires')}
        />
      </div>

      <div className="flex gap-3 pt-2">
        {onAnnuler && (
          <Bouton type="button" variante="contour" onClick={onAnnuler} className="flex-1">
            Annuler
          </Bouton>
        )}
        <Bouton type="submit" className="flex-1" disabled={isPending}>
          {isPending ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Enregistrement...</>
          ) : (
            <><Save className="h-4 w-4" /> Enregistrer la consultation</>
          )}
        </Bouton>
      </div>
    </form>
  );
}
