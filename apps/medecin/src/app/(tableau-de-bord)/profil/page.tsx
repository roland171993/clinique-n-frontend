'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useProfilMedecin, useMettreAJourProfilMedecin } from '@/hooks/use-profil-medecin';
import { Chargement, Alerte, Bouton, ChampSaisie } from '@clinique-n/ui';
import { Save, Loader2 } from 'lucide-react';
import type { MiseAJourProfilMedecin } from '@clinique-n/types';

export default function PageProfil() {
  const { data: profil, isLoading, isError } = useProfilMedecin();
  const { mutate: enregistrer, isPending, isSuccess, isError: erreurEnregistrement } =
    useMettreAJourProfilMedecin();

  const { register, handleSubmit, reset, watch, setValue } = useForm<MiseAJourProfilMedecin>();

  useEffect(() => {
    if (profil) {
      reset({
        specialite: profil.specialite ?? '',
        qualification: profil.qualification ?? '',
        annees_experience: profil.annees_experience,
        honoraires_consultation: Number(profil.honoraires_consultation),
        est_disponible: profil.est_disponible,
      });
    }
  }, [profil, reset]);

  const estDisponible = watch('est_disponible');

  if (isLoading) return <Chargement texte="Chargement du profil..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mon Profil</h1>
        <p className="text-muted-foreground">
          Informations de votre fiche médecin (spécialité, qualification, honoraires)
        </p>
      </div>

      {isError && (
        <Alerte variante="destructif">
          <p>Erreur de chargement du profil.</p>
        </Alerte>
      )}

      {profil && (
        <div className="rounded-xl border bg-card p-6 max-w-2xl">
          {erreurEnregistrement && (
            <Alerte variante="destructif" className="mb-4">
              <p>Erreur lors de l&apos;enregistrement.</p>
            </Alerte>
          )}
          {isSuccess && (
            <Alerte className="mb-4">
              <p>Profil mis à jour avec succès.</p>
            </Alerte>
          )}

          <form onSubmit={handleSubmit((d) => enregistrer(d))} className="space-y-5">
            <ChampSaisie etiquette="Spécialité" {...register('specialite')} />
            <ChampSaisie etiquette="Qualification" {...register('qualification')} />
            <div className="grid grid-cols-2 gap-4">
              <ChampSaisie
                etiquette="Années d'expérience"
                type="number"
                {...register('annees_experience', { valueAsNumber: true })}
              />
              <ChampSaisie
                etiquette="Honoraires de consultation"
                type="number"
                step="0.01"
                {...register('honoraires_consultation', { valueAsNumber: true })}
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="est_disponible"
                type="checkbox"
                checked={estDisponible ?? false}
                onChange={(e) => setValue('est_disponible', e.target.checked)}
                className="h-4 w-4 rounded border-input"
              />
              <label htmlFor="est_disponible" className="text-sm font-medium">
                Disponible pour de nouveaux rendez-vous
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 text-sm text-muted-foreground">
              <p>Clinique #{profil.id_clinique}</p>
              <p>
                Note moyenne :{' '}
                {profil.note_moyenne != null ? profil.note_moyenne.toFixed(1) : 'Aucune évaluation'}
              </p>
            </div>

            <Bouton type="submit" disabled={isPending}>
              {isPending ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Enregistrement...</>
              ) : (
                <><Save className="h-4 w-4" /> Enregistrer</>
              )}
            </Bouton>
          </form>
        </div>
      )}
    </div>
  );
}
