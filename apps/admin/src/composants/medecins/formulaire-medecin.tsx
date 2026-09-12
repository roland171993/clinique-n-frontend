'use client';
// Formulaire de création/édition d'un médecin — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { ProfilMedecin } from '@clinique-n/types';
import { ClientApiError } from '@clinique-n/client-api';
import { useCreerMedecin, useMettreAJourMedecin } from '@/hooks/use-medecins';
import { useListeCliniques } from '@/hooks/use-cliniques';

interface PropsFormulaireMedecin {
  ouvert: boolean;
  onFermer: () => void;
  medecin?: ProfilMedecin | null | undefined;
}

const ETAT_INITIAL = {
  id_utilisateur: '', id_clinique: '', specialite: '', qualification: '',
  annees_experience: '0', honoraires_consultation: '0', montant_avance: '0',
};

export function FormulaireMedecin({ ouvert, onFermer, medecin }: PropsFormulaireMedecin) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [erreur, setErreur] = useState<string | null>(null);

  const { data: cliniques } = useListeCliniques({ page: 1, per_page: 100 });
  const { mutate: creer, isPending: creationEnCours } = useCreerMedecin();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourMedecin();
  const enCours = creationEnCours || majEnCours;

  useEffect(() => {
    if (ouvert) {
      if (medecin) {
        setChamps({
          id_utilisateur: String(medecin.id_utilisateur),
          id_clinique: String(medecin.id_clinique),
          specialite: medecin.specialite ?? '',
          qualification: medecin.qualification ?? '',
          annees_experience: String(medecin.annees_experience),
          honoraires_consultation: medecin.honoraires_consultation,
          montant_avance: medecin.montant_avance,
        });
      } else {
        setChamps({
          ...ETAT_INITIAL,
          id_clinique: cliniques?.data[0] ? String(cliniques.data[0].id) : '',
        });
      }
      setErreur(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ouvert, medecin]);

  function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    const specialite = champs.specialite.trim();
    const qualification = champs.qualification.trim();

    if (medecin) {
      mettreAJour(
        {
          id: medecin.id,
          corps: {
            ...(specialite ? { specialite } : {}),
            ...(qualification ? { qualification } : {}),
            annees_experience: Number(champs.annees_experience),
            honoraires_consultation: Number(champs.honoraires_consultation),
            montant_avance: Number(champs.montant_avance),
          },
        },
        { onSuccess: surSucces, onError: surErreur },
      );
      return;
    }

    const idUtilisateur = Number(champs.id_utilisateur);
    const idClinique = Number(champs.id_clinique);
    if (!idUtilisateur || !idClinique) {
      setErreur("L'ID utilisateur et la clinique sont requis.");
      return;
    }

    creer(
      {
        idClinique,
        corps: {
          id_utilisateur: idUtilisateur,
          ...(specialite ? { specialite } : {}),
          ...(qualification ? { qualification } : {}),
          annees_experience: Number(champs.annees_experience),
          honoraires_consultation: Number(champs.honoraires_consultation),
          montant_avance: Number(champs.montant_avance),
        },
      },
      { onSuccess: surSucces, onError: surErreur },
    );
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogueTitre>{medecin ? 'Modifier le médecin' : 'Nouveau médecin'}</DialogueTitre>
        <DialogueDescription>
          {medecin
            ? `Mise à jour du profil médecin #${medecin.id}`
            : "Créez un nouveau profil médecin lié à un compte utilisateur existant."}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && <Alerte variante="destructif"><p>{erreur}</p></Alerte>}

          {!medecin && (
            <div className="grid grid-cols-2 gap-4">
              <ChampSaisie
                etiquette="ID utilisateur *"
                type="number"
                min="1"
                value={champs.id_utilisateur}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, id_utilisateur: e.target.value }))}
                messageAide="Aucun annuaire d'utilisateurs n'existe encore — indiquez l'ID du compte (role médecin)"
                required
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Clinique *</label>
                <select
                  value={champs.id_clinique}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setChamps((c) => ({ ...c, id_clinique: e.target.value }))}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  required
                >
                  <option value="" disabled>Sélectionner...</option>
                  {cliniques?.data.map((c) => (
                    <option key={c.id} value={c.id}>{c.nom} (#{c.id})</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Spécialité"
              value={champs.specialite}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, specialite: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Qualification"
              value={champs.qualification}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, qualification: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <ChampSaisie
              etiquette="Années d'expérience"
              type="number"
              min="0"
              value={champs.annees_experience}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, annees_experience: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Honoraires (FCFA)"
              type="number"
              min="0"
              step="0.01"
              value={champs.honoraires_consultation}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, honoraires_consultation: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Montant avance (FCFA)"
              type="number"
              min="0"
              step="0.01"
              value={champs.montant_avance}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, montant_avance: e.target.value }))}
            />
          </div>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : medecin ? 'Enregistrer' : 'Créer le médecin'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
