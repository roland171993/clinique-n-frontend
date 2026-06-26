'use client';
// Formulaire de création d'un dossier de consultation
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bouton, ChampSaisie, Alerte } from '@clinique-n/ui';
import { useCréerConsultation } from '@/hooks/use-consultations';
import { FormulaireMedicaments } from './formulaire-medicaments';
import { FormulaireSignesVitaux } from './formulaire-signes-vitaux';
import { useState } from 'react';
import { Save, Loader2 } from 'lucide-react';

const schemaConsultation = z.object({
  rendez_vous_id:  z.number().positive('ID rendez-vous requis'),
  motif:           z.string().min(5, 'Le motif doit faire au moins 5 caractères').max(200),
  symptomes:       z.string().min(10, 'Décrivez les symptômes (min. 10 caractères)').max(2000),
  diagnostic:      z.string().min(10, 'Le diagnostic doit faire au moins 10 caractères').max(2000),
  plan_traitement: z.string().min(10, 'Le plan de traitement doit faire au moins 10 caractères').max(2000),
  notes_suivi:     z.string().max(1000).optional(),
});

type DonneesFormulaireConsultation = z.infer<typeof schemaConsultation>;

interface PropsFormulaireConsultation {
  rendezVousId: number;
  patientId?: number;
  onSucces?: () => void;
  onAnnuler?: () => void;
}

export function FormulaireConsultation({
  rendezVousId,
  patientId,
  onSucces,
  onAnnuler,
}: PropsFormulaireConsultation) {
  const [ongletActif, setOngletActif] = useState<'consultation' | 'signes-vitaux'>('consultation');
  const { mutate: creerConsultation, isPending, isError, error } = useCréerConsultation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DonneesFormulaireConsultation>({
    resolver: zodResolver(schemaConsultation),
    defaultValues: { rendez_vous_id: rendezVousId },
  });

  const soumettre = (donnees: DonneesFormulaireConsultation) => {
    creerConsultation(donnees, {
      onSuccess: () => onSucces?.(),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex border-b">
        {[
          { id: 'consultation',  libelle: '📋 Consultation' },
          { id: 'signes-vitaux', libelle: '❤️ Signes vitaux' },
        ].map((onglet) => (
          <button
            key={onglet.id}
            onClick={() => setOngletActif(onglet.id as typeof ongletActif)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              ongletActif === onglet.id
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {onglet.libelle}
          </button>
        ))}
      </div>

      {ongletActif === 'consultation' && (
        <form onSubmit={handleSubmit(soumettre)} className="space-y-5">
          {isError && (
            <Alerte variante="destructif">
              <p className="text-sm">
                {(error as Error)?.message ?? 'Erreur lors de la création de la consultation'}
              </p>
            </Alerte>
          )}

          <input type="hidden" {...register('rendez_vous_id', { valueAsNumber: true })} />

          <ChampSaisie
            etiquette="Motif de consultation"
            placeholder="Ex: Douleurs abdominales persistantes depuis 3 jours"
            messageErreur={errors.motif?.message}
            {...register('motif')}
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
              {...register('plan_traitement')}
            />
            {errors.plan_traitement && (
              <p className="text-xs text-destructive">{errors.plan_traitement.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Notes de suivi (optionnel)</label>
            <textarea
              rows={2}
              placeholder="Notes complémentaires pour le suivi..."
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
              {...register('notes_suivi')}
            />
          </div>

          <FormulaireMedicaments />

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
      )}

      {ongletActif === 'signes-vitaux' && patientId && (
        <FormulaireSignesVitaux patientId={patientId} />
      )}
    </div>
  );
}
