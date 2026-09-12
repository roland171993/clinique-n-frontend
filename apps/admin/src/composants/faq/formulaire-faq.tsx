'use client';
// Formulaire de création/édition d'une FAQ — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { QuestionFrequente } from '@clinique-n/client-api';
import { ClientApiError } from '@clinique-n/client-api';
import { useCreerFaq, useMettreAJourFaq } from '@/hooks/use-faq';

interface PropsFormulaireFaq {
  ouvert: boolean;
  onFermer: () => void;
  faq?: QuestionFrequente | null | undefined;
}

const ETAT_INITIAL = {
  question: '', reponse: '', category: '', ordre_affichage: '0', est_actif: true,
};

export function FormulaireFaq({ ouvert, onFermer, faq }: PropsFormulaireFaq) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [erreur, setErreur] = useState<string | null>(null);

  const { mutate: creer, isPending: creationEnCours } = useCreerFaq();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourFaq();
  const enCours = creationEnCours || majEnCours;

  useEffect(() => {
    if (ouvert) {
      if (faq) {
        setChamps({
          question: faq.question,
          reponse: faq.reponse,
          category: faq.category ?? '',
          ordre_affichage: String(faq.ordre_affichage),
          est_actif: faq.est_actif,
        });
      } else {
        setChamps(ETAT_INITIAL);
      }
      setErreur(null);
    }
  }, [ouvert, faq]);

  function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    const corps = {
      question: champs.question.trim(),
      reponse: champs.reponse.trim(),
      category: champs.category.trim() || null,
      ordre_affichage: Number(champs.ordre_affichage) || 0,
      est_actif: champs.est_actif,
    };

    if (faq) {
      mettreAJour({ id: faq.id, corps }, { onSuccess: surSucces, onError: surErreur });
      return;
    }

    creer(corps, { onSuccess: surSucces, onError: surErreur });
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogueTitre>{faq ? 'Modifier la question' : 'Nouvelle question'}</DialogueTitre>
        <DialogueDescription>
          {faq ? `Mise à jour de la FAQ #${faq.id}` : 'Ajoutez une nouvelle question fréquente.'}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && <Alerte variante="destructif"><p>{erreur}</p></Alerte>}

          <ChampSaisie
            etiquette="Question *"
            value={champs.question}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, question: e.target.value }))}
            required
            minLength={5}
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Réponse *</label>
            <textarea
              value={champs.reponse}
              onChange={(e) => setChamps((c) => ({ ...c, reponse: e.target.value }))}
              required
              minLength={5}
              rows={5}
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Catégorie"
              value={champs.category}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, category: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Ordre d'affichage"
              type="number"
              min="0"
              value={champs.ordre_affichage}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, ordre_affichage: e.target.value }))}
              messageAide="Les questions sont triées par ordre croissant"
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <input
              type="checkbox"
              checked={champs.est_actif}
              onChange={(e) => setChamps((c) => ({ ...c, est_actif: e.target.checked }))}
              className="h-4 w-4 rounded border-input"
            />
            Active (visible publiquement)
          </label>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : faq ? 'Enregistrer' : 'Créer la question'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
