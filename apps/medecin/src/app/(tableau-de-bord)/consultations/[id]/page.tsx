'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  useConsultation, useRapportMedical, useOrdonnances,
  useCreerOrdonnance, useMettreAJourConsultation,
} from '@/hooks/use-consultations';
import { Chargement, Alerte, Badge, Bouton, Carte, EnteteCarte, TitreCarte, ContenuCarte } from '@clinique-n/ui';
import { ArrowLeft, Pill, Plus } from 'lucide-react';

const LIBELLES_STATUT: Record<string, string> = { open: 'En cours', closed: 'Clôturée' };

export default function PageDetailConsultation() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const idConsultation = Number(params.id);

  const { data: consultation, isLoading, isError } = useConsultation(idConsultation);
  const { data: rapport } = useRapportMedical(idConsultation);
  const { data: ordonnances } = useOrdonnances(idConsultation);
  const { mutate: creerOrdonnance, isPending: creationEnCours } = useCreerOrdonnance(idConsultation);
  const { mutate: mettreAJour, isPending: sauvegardeEnCours } = useMettreAJourConsultation(idConsultation);

  const [afficherFormulaireOrdonnance, setAfficherFormulaireOrdonnance] = useState(false);
  const [nomMedicament, setNomMedicament] = useState('');
  const [posologie, setPosologie] = useState('');
  const [frequence, setFrequence] = useState('');
  const [dureeJours, setDureeJours] = useState('');
  const [instructions, setInstructions] = useState('');
  const [notesSuivi, setNotesSuivi] = useState('');

  if (isLoading) return <Chargement texte="Chargement de la consultation..." />;
  if (isError || !consultation) {
    return <Alerte variante="destructif"><p>Consultation introuvable.</p></Alerte>;
  }

  const soumettreOrdonnance = () => {
    if (nomMedicament.trim().length < 2) return;
    creerOrdonnance(
      {
        nom_medicament: nomMedicament.trim(),
        ...(posologie.trim() ? { posologie: posologie.trim() } : {}),
        ...(frequence.trim() ? { frequence: frequence.trim() } : {}),
        ...(dureeJours.trim() ? { duree_jours: Number(dureeJours) } : {}),
        ...(instructions.trim() ? { instructions: instructions.trim() } : {}),
      },
      {
        onSuccess: () => {
          setNomMedicament(''); setPosologie(''); setFrequence('');
          setDureeJours(''); setInstructions(''); setAfficherFormulaireOrdonnance(false);
        },
      },
    );
  };

  const cloturerConsultation = () => {
    mettreAJour({
      statut: 'closed',
      ...(notesSuivi.trim() ? { notes_suivi: notesSuivi.trim() } : {}),
    });
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.push('/consultations')}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Retour aux consultations
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Consultation #{consultation.id}</h1>
          <p className="text-muted-foreground">
            Patient #{consultation.id_patient} ·{' '}
            {new Date(consultation.date_consultation).toLocaleDateString('fr-FR')}
          </p>
        </div>
        <Badge variante={consultation.statut === 'closed' ? 'secondaire' : 'succes'}>
          {LIBELLES_STATUT[consultation.statut] ?? consultation.statut}
        </Badge>
      </div>

      <Carte>
        <EnteteCarte><TitreCarte>Dossier médical</TitreCarte></EnteteCarte>
        <ContenuCarte className="space-y-3 text-sm">
          <p><span className="font-medium">Motif : </span>{consultation.motif_principal ?? '—'}</p>
          {rapport && (
            <>
              <p><span className="font-medium">Symptômes : </span>{rapport.symptomes ?? '—'}</p>
              <p><span className="font-medium">Diagnostic : </span>{rapport.diagnostic ?? '—'}</p>
              <p><span className="font-medium">Plan de traitement : </span>{rapport.traitement ?? '—'}</p>
            </>
          )}
        </ContenuCarte>
      </Carte>

      <Carte>
        <EnteteCarte className="flex flex-row items-center justify-between">
          <TitreCarte>Ordonnances</TitreCarte>
          {consultation.statut === 'open' && !afficherFormulaireOrdonnance && (
            <Bouton taille="petit" onClick={() => setAfficherFormulaireOrdonnance(true)}>
              <Plus className="h-3.5 w-3.5" /> Ajouter
            </Bouton>
          )}
        </EnteteCarte>
        <ContenuCarte className="space-y-3">
          {afficherFormulaireOrdonnance && (
            <div className="space-y-2 rounded-lg border p-3">
              <input
                value={nomMedicament}
                onChange={(e) => setNomMedicament(e.target.value)}
                placeholder="Médicament (ex: Paracétamol 1000mg)"
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={posologie}
                  onChange={(e) => setPosologie(e.target.value)}
                  placeholder="Posologie (ex: 1 comprimé)"
                  className="rounded-lg border px-3 py-2 text-sm"
                />
                <input
                  value={frequence}
                  onChange={(e) => setFrequence(e.target.value)}
                  placeholder="Fréquence (ex: 3x/jour)"
                  className="rounded-lg border px-3 py-2 text-sm"
                />
              </div>
              <input
                value={dureeJours}
                onChange={(e) => setDureeJours(e.target.value)}
                type="number"
                placeholder="Durée (jours)"
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Instructions (ex: après les repas)"
                rows={2}
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />
              <div className="flex gap-2 justify-end">
                <Bouton variante="secondaire" taille="petit" onClick={() => setAfficherFormulaireOrdonnance(false)}>
                  Annuler
                </Bouton>
                <Bouton
                  taille="petit"
                  disabled={nomMedicament.trim().length < 2 || creationEnCours}
                  onClick={soumettreOrdonnance}
                >
                  Enregistrer
                </Bouton>
              </div>
            </div>
          )}

          {(ordonnances?.length ?? 0) === 0 && !afficherFormulaireOrdonnance ? (
            <p className="text-sm text-muted-foreground text-center py-4">Aucune ordonnance</p>
          ) : (
            ordonnances?.map((o) => (
              <div key={o.id} className="flex items-start gap-3 rounded-lg border p-3">
                <Pill className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">{o.nom_medicament}</p>
                  <p className="text-muted-foreground text-xs">
                    {[o.posologie, o.frequence, o.duree_jours ? `${o.duree_jours} jours` : null]
                      .filter(Boolean).join(' · ') || '—'}
                  </p>
                  {o.instructions && <p className="text-muted-foreground text-xs mt-0.5">{o.instructions}</p>}
                </div>
              </div>
            ))
          )}
        </ContenuCarte>
      </Carte>

      {consultation.statut === 'open' && (
        <Carte>
          <EnteteCarte><TitreCarte>Clôturer la consultation</TitreCarte></EnteteCarte>
          <ContenuCarte className="space-y-3">
            <textarea
              value={notesSuivi}
              onChange={(e) => setNotesSuivi(e.target.value)}
              placeholder="Notes de suivi (optionnel) — ex: revoir dans 5 jours si persistance"
              rows={3}
              className="w-full rounded-lg border px-3 py-2 text-sm"
            />
            <Bouton disabled={sauvegardeEnCours} onClick={cloturerConsultation}>
              Clôturer la consultation
            </Bouton>
          </ContenuCarte>
        </Carte>
      )}

      {consultation.statut === 'closed' && consultation.notes_suivi && (
        <Alerte>
          <p className="text-sm"><span className="font-medium">Notes de suivi : </span>{consultation.notes_suivi}</p>
        </Alerte>
      )}
    </div>
  );
}
