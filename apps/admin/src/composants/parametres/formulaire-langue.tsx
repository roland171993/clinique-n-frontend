'use client';
// Formulaire de création/édition d'une langue — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { Langue } from '@clinique-n/types';
import { ClientApiError } from '@clinique-n/client-api';
import { useCreerLangue, useMettreAJourLangue } from '@/hooks/use-langues';

interface PropsFormulaireLangue {
  ouvert: boolean;
  onFermer: () => void;
  langue?: Langue | null | undefined;
}

const ETAT_INITIAL = {
  nom: '', code: '', nom_natif: '', drapeau: '', sens_ecriture: 'ltr' as 'ltr' | 'rtl', est_defaut: false,
};

export function FormulaireLangue({ ouvert, onFermer, langue }: PropsFormulaireLangue) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [erreur, setErreur] = useState<string | null>(null);

  const { mutate: creer, isPending: creationEnCours } = useCreerLangue();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourLangue();
  const enCours = creationEnCours || majEnCours;

  useEffect(() => {
    if (ouvert) {
      if (langue) {
        setChamps({
          nom: langue.nom,
          code: langue.code,
          nom_natif: langue.nom_natif ?? '',
          drapeau: langue.drapeau ?? '',
          sens_ecriture: langue.sens_ecriture,
          est_defaut: langue.est_defaut,
        });
      } else {
        setChamps(ETAT_INITIAL);
      }
      setErreur(null);
    }
  }, [ouvert, langue]);

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    if (!champs.nom.trim() || !champs.code.trim()) {
      setErreur('Le nom et le code sont requis.');
      return;
    }

    const corps = {
      nom: champs.nom.trim(),
      code: champs.code.trim().toLowerCase(),
      nom_natif: champs.nom_natif.trim() || null,
      drapeau: champs.drapeau.trim() || null,
      sens_ecriture: champs.sens_ecriture,
      est_defaut: champs.est_defaut,
      est_actif: true,
    };

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    if (langue) {
      mettreAJour({ id: langue.id, corps }, { onSuccess: surSucces, onError: surErreur });
    } else {
      creer(corps, { onSuccess: surSucces, onError: surErreur });
    }
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-lg">
        <DialogueTitre>{langue ? 'Modifier la langue' : 'Nouvelle langue'}</DialogueTitre>
        <DialogueDescription>
          {langue ? `Mise à jour de « ${langue.nom} »` : 'Ajoutez une langue disponible sur la plateforme.'}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && <Alerte variante="destructif"><p>{erreur}</p></Alerte>}

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Nom *"
              value={champs.nom}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, nom: e.target.value }))}
              required
            />
            <ChampSaisie
              etiquette="Code (ISO 639-1) *"
              value={champs.code}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, code: e.target.value }))}
              messageAide="ex : fr, en, ar"
              maxLength={5}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Nom natif"
              value={champs.nom_natif}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, nom_natif: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Drapeau (emoji)"
              value={champs.drapeau}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, drapeau: e.target.value }))}
              messageAide="ex : 🇫🇷"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Sens d&apos;écriture</label>
            <select
              value={champs.sens_ecriture}
              onChange={(e) => setChamps((c) => ({ ...c, sens_ecriture: e.target.value as 'ltr' | 'rtl' }))}
              className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="ltr">Gauche à droite (ltr)</option>
              <option value="rtl">Droite à gauche (rtl)</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={champs.est_defaut}
              onChange={(e) => setChamps((c) => ({ ...c, est_defaut: e.target.checked }))}
            />
            Définir comme langue par défaut
          </label>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : langue ? 'Enregistrer' : 'Créer la langue'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
