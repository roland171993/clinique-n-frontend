'use client';
// Formulaire de saisie des signes vitaux avec calcul IMC automatique
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bouton, Alerte } from '@clinique-n/ui';
import { Loader2, Save } from 'lucide-react';
import { creerServiceConsultations } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const schemaSignesVitaux = z.object({
  poids_kg:                  z.number().min(1).max(300).optional(),
  taille_cm:                 z.number().min(50).max(250).optional(),
  tension_systolique:        z.number().min(60).max(250).optional(),
  tension_diastolique:       z.number().min(40).max(150).optional(),
  frequence_cardiaque_bpm:   z.number().min(30).max(250).optional(),
  temperature_celsius:       z.number().min(34).max(43).optional(),
  glycemie_mg_dl:            z.number().min(40).max(600).optional(),
  saturation_o2_pourcent:    z.number().min(70).max(100).optional(),
});

type DonneesSignesVitaux = z.infer<typeof schemaSignesVitaux>;

interface PropsFormulaireSignesVitaux {
  patientId: number;
  consultationId?: number;
  onSucces?: () => void;
}

export function FormulaireSignesVitaux({ patientId, consultationId, onSucces }: PropsFormulaireSignesVitaux) {
  const clientCache = useQueryClient();
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<DonneesSignesVitaux>({
    resolver: zodResolver(schemaSignesVitaux),
  });

  const poids = watch('poids_kg');
  const taille = watch('taille_cm');
  const imc = poids && taille ? (poids / ((taille / 100) ** 2)).toFixed(1) : null;

  const { mutate: enregistrer, isPending, isError } = useMutation({
    mutationFn: (donnees: DonneesSignesVitaux) => {
      const service = creerServiceConsultations(creerClientApiClient());
      return service.enregistrerSignesVitaux(consultationId ?? 0, { ...donnees, patient_id: patientId });
    },
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: ['signes-vitaux', patientId] });
      onSucces?.();
    },
  });

  const champs: { cle: keyof DonneesSignesVitaux; libelle: string; placeholder: string }[] = [
    { cle: 'poids_kg',               libelle: 'Poids (kg)',          placeholder: '70' },
    { cle: 'taille_cm',              libelle: 'Taille (cm)',         placeholder: '175' },
    { cle: 'tension_systolique',     libelle: 'Tension systolique',  placeholder: '120' },
    { cle: 'tension_diastolique',    libelle: 'Tension diastolique', placeholder: '80' },
    { cle: 'frequence_cardiaque_bpm',libelle: 'Fréquence cardiaque', placeholder: '72' },
    { cle: 'temperature_celsius',    libelle: 'Température (°C)',    placeholder: '37.0' },
    { cle: 'glycemie_mg_dl',         libelle: 'Glycémie (mg/dL)',    placeholder: '90' },
    { cle: 'saturation_o2_pourcent', libelle: 'Saturation O₂ (%)',   placeholder: '98' },
  ];

  return (
    <form onSubmit={handleSubmit((d) => enregistrer(d))} className="space-y-5">
      {isError && (
        <Alerte variante="destructif">
          <p>Erreur lors de l&apos;enregistrement des signes vitaux.</p>
        </Alerte>
      )}

      {imc && (
        <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 flex items-center justify-between">
          <span className="text-sm font-medium">IMC calculé automatiquement</span>
          <span className="text-lg font-bold text-primary">{imc} kg/m²</span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {champs.map((champ) => (
          <div key={champ.cle} className="space-y-1.5">
            <label className="text-sm font-medium">{champ.libelle}</label>
            <input
              type="number"
              step="0.1"
              placeholder={champ.placeholder}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              {...register(champ.cle, { valueAsNumber: true })}
            />
            {errors[champ.cle] && (
              <p className="text-xs text-destructive">{errors[champ.cle]?.message}</p>
            )}
          </div>
        ))}
      </div>

      <Bouton type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Enregistrement...</>
        ) : (
          <><Save className="h-4 w-4" /> Enregistrer les signes vitaux</>
        )}
      </Bouton>
    </form>
  );
}
