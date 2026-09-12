'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useMesPatients } from '@/hooks/use-patients';
import { useSignesVitauxPatient, useEnregistrerSignesVitaux } from '@/hooks/use-signes-vitaux';
import { Chargement, Alerte, Bouton } from '@clinique-n/ui';
import { Save, Loader2 } from 'lucide-react';

interface DonneesFormulaire {
  tension_systolique?: number;
  tension_diastolique?: number;
  frequence_cardiaque?: number;
  temperature?: number;
  poids?: number;
  taille?: number;
  saturation_oxygene?: number;
  glycemie?: number;
  notes?: string;
}

const CHAMPS: { cle: keyof DonneesFormulaire; libelle: string; placeholder: string; step?: string }[] = [
  { cle: 'tension_systolique', libelle: 'Tension systolique (mmHg)', placeholder: '120' },
  { cle: 'tension_diastolique', libelle: 'Tension diastolique (mmHg)', placeholder: '80' },
  { cle: 'frequence_cardiaque', libelle: 'Fréquence cardiaque (bpm)', placeholder: '72' },
  { cle: 'temperature', libelle: 'Température (°C)', placeholder: '37.0', step: '0.1' },
  { cle: 'poids', libelle: 'Poids (kg)', placeholder: '70', step: '0.1' },
  { cle: 'taille', libelle: 'Taille (cm)', placeholder: '175', step: '0.1' },
  { cle: 'saturation_oxygene', libelle: 'Saturation O₂ (%)', placeholder: '98' },
  { cle: 'glycemie', libelle: 'Glycémie (mg/dL)', placeholder: '90', step: '0.1' },
];

function PageSignesVitauxContenu() {
  const params = useSearchParams();
  const patientInitial = params.get('patient');
  const [idPatient, setIdPatient] = useState<number | null>(
    patientInitial ? Number(patientInitial) : null,
  );

  const { data: patients, isLoading: chargementPatients } = useMesPatients({ page: 1, taille_page: 50 });
  const { data: vitaux, isLoading: chargementVitaux } = useSignesVitauxPatient(idPatient, {
    page: 1,
    taille_page: 20,
  });
  const { mutate: enregistrer, isPending, isError, isSuccess } = useEnregistrerSignesVitaux();

  useEffect(() => {
    if (patientInitial) setIdPatient(Number(patientInitial));
  }, [patientInitial]);

  const { register, handleSubmit, reset } = useForm<DonneesFormulaire>();

  const soumettre = (donnees: DonneesFormulaire) => {
    if (!idPatient) return;
    enregistrer(
      { id_patient: idPatient, ...donnees },
      { onSuccess: () => reset() },
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Signes Vitaux</h1>
        <p className="text-muted-foreground">
          Historique et enregistrement des mesures physiologiques de vos patients
        </p>
      </div>

      <div className="rounded-xl border bg-card p-4">
        <label className="text-sm font-medium">Sélectionner un patient</label>
        {chargementPatients ? (
          <Chargement />
        ) : (
          <select
            value={idPatient ?? ''}
            onChange={(e) => setIdPatient(e.target.value ? Number(e.target.value) : null)}
            className="mt-1.5 flex h-9 w-full max-w-md rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">— Choisir un patient —</option>
            {patients?.data.map((p) => (
              <option key={p.id_patient} value={p.id_patient}>
                {p.nom}
              </option>
            ))}
          </select>
        )}
      </div>

      {idPatient && (
        <>
          <div className="rounded-xl border bg-card p-6">
            <h2 className="font-semibold mb-4">Nouvelle mesure</h2>
            {isError && (
              <Alerte variante="destructif" className="mb-4">
                <p>Erreur lors de l&apos;enregistrement des signes vitaux.</p>
              </Alerte>
            )}
            {isSuccess && (
              <Alerte className="mb-4">
                <p>Signes vitaux enregistrés.</p>
              </Alerte>
            )}
            <form onSubmit={handleSubmit(soumettre)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CHAMPS.map((champ) => (
                  <div key={champ.cle} className="space-y-1.5">
                    <label className="text-sm font-medium">{champ.libelle}</label>
                    <input
                      type="number"
                      step={champ.step ?? '1'}
                      placeholder={champ.placeholder}
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      {...register(champ.cle, { valueAsNumber: true })}
                    />
                  </div>
                ))}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Notes</label>
                <textarea
                  rows={2}
                  className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
                  {...register('notes')}
                />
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

          <div className="rounded-xl border bg-card overflow-hidden">
            <div className="px-4 py-3 border-b font-semibold text-sm">Historique</div>
            {chargementVitaux ? (
              <Chargement texte="Chargement..." />
            ) : (vitaux?.data.length ?? 0) === 0 ? (
              <div className="p-6 text-center text-muted-foreground">Aucune mesure enregistrée.</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 font-medium">Date</th>
                    <th className="px-4 py-2 font-medium">Tension</th>
                    <th className="px-4 py-2 font-medium">FC</th>
                    <th className="px-4 py-2 font-medium">Temp.</th>
                    <th className="px-4 py-2 font-medium">Poids</th>
                    <th className="px-4 py-2 font-medium">SpO₂</th>
                    <th className="px-4 py-2 font-medium">IMC</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {vitaux?.data.map((v) => (
                    <tr key={v.id}>
                      <td className="px-4 py-2">{new Date(v.enregistre_le).toLocaleString('fr-FR')}</td>
                      <td className="px-4 py-2">
                        {v.tension_systolique && v.tension_diastolique
                          ? `${v.tension_systolique}/${v.tension_diastolique}`
                          : '—'}
                      </td>
                      <td className="px-4 py-2">{v.frequence_cardiaque ?? '—'}</td>
                      <td className="px-4 py-2">{v.temperature ? `${v.temperature}°C` : '—'}</td>
                      <td className="px-4 py-2">{v.poids ? `${v.poids} kg` : '—'}</td>
                      <td className="px-4 py-2">{v.saturation_oxygene ? `${v.saturation_oxygene}%` : '—'}</td>
                      <td className="px-4 py-2">{v.bmi ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function PageSignesVitaux() {
  return (
    <Suspense fallback={<Chargement texte="Chargement..." />}>
      <PageSignesVitauxContenu />
    </Suspense>
  );
}
