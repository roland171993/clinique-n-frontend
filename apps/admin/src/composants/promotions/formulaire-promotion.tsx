'use client';
// Formulaire de création/édition d'une promotion — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { Promotion } from '@clinique-n/client-api';
import { ClientApiError } from '@clinique-n/client-api';
import { useCreerPromotion, useMettreAJourPromotion } from '@/hooks/use-promotions';

interface PropsFormulairePromotion {
  ouvert: boolean;
  onFermer: () => void;
  promotion?: Promotion | null | undefined;
}

function versDateInput(date: string | null | undefined) {
  if (!date) return '';
  return date.slice(0, 10);
}

const ETAT_INITIAL = {
  code: '', nom: '', type: 'percentage', valeur: '0',
  montant_min_commande: '', remise_maximale: '', limite_utilisation: '',
  debut_le: '', expire_le: '', est_actif: true, applicable_a: 'all',
};

export function FormulairePromotion({ ouvert, onFermer, promotion }: PropsFormulairePromotion) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [erreur, setErreur] = useState<string | null>(null);

  const { mutate: creer, isPending: creationEnCours } = useCreerPromotion();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourPromotion();
  const enCours = creationEnCours || majEnCours;

  useEffect(() => {
    if (ouvert) {
      if (promotion) {
        setChamps({
          code: promotion.code,
          nom: promotion.nom,
          type: promotion.type,
          valeur: promotion.valeur,
          montant_min_commande: promotion.montant_min_commande ?? '',
          remise_maximale: promotion.remise_maximale ?? '',
          limite_utilisation: promotion.limite_utilisation != null ? String(promotion.limite_utilisation) : '',
          debut_le: versDateInput(promotion.debut_le),
          expire_le: versDateInput(promotion.expire_le),
          est_actif: promotion.est_actif,
          applicable_a: promotion.applicable_a,
        });
      } else {
        setChamps(ETAT_INITIAL);
      }
      setErreur(null);
    }
  }, [ouvert, promotion]);

  function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    const corps = {
      code: champs.code.trim().toUpperCase(),
      nom: champs.nom.trim(),
      type: champs.type,
      valeur: Number(champs.valeur),
      montant_min_commande: champs.montant_min_commande ? Number(champs.montant_min_commande) : null,
      remise_maximale: champs.remise_maximale ? Number(champs.remise_maximale) : null,
      limite_utilisation: champs.limite_utilisation ? Number(champs.limite_utilisation) : null,
      debut_le: champs.debut_le ? new Date(champs.debut_le).toISOString() : null,
      expire_le: champs.expire_le ? new Date(champs.expire_le).toISOString() : null,
      est_actif: champs.est_actif,
      applicable_a: champs.applicable_a,
    };

    if (promotion) {
      mettreAJour({ id: promotion.id, corps }, { onSuccess: surSucces, onError: surErreur });
      return;
    }

    creer(corps, { onSuccess: surSucces, onError: surErreur });
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogueTitre>{promotion ? 'Modifier la promotion' : 'Nouveau code promo'}</DialogueTitre>
        <DialogueDescription>
          {promotion ? `Mise à jour de la promotion #${promotion.id}` : 'Créez un nouveau code promo.'}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && <Alerte variante="destructif"><p>{erreur}</p></Alerte>}

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Code *"
              value={champs.code}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, code: e.target.value }))}
              messageAide="Ex: PROMO2026"
              required
              maxLength={50}
            />
            <ChampSaisie
              etiquette="Nom *"
              value={champs.nom}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, nom: e.target.value }))}
              required
              maxLength={255}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Type *</label>
              <select
                value={champs.type}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setChamps((c) => ({ ...c, type: e.target.value }))}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="percentage">Pourcentage</option>
                <option value="fixed">Montant fixe</option>
              </select>
            </div>
            <ChampSaisie
              etiquette={champs.type === 'percentage' ? 'Valeur (%) *' : 'Valeur (FCFA) *'}
              type="number"
              min="0"
              step="0.01"
              value={champs.valeur}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, valeur: e.target.value }))}
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <ChampSaisie
              etiquette="Montant min. commande"
              type="number"
              min="0"
              step="0.01"
              value={champs.montant_min_commande}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, montant_min_commande: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Remise maximale"
              type="number"
              min="0"
              step="0.01"
              value={champs.remise_maximale}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, remise_maximale: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Limite d'utilisation"
              type="number"
              min="0"
              value={champs.limite_utilisation}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, limite_utilisation: e.target.value }))}
              messageAide="Vide = illimité"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Date de début"
              type="date"
              value={champs.debut_le}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, debut_le: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Date d'expiration"
              type="date"
              value={champs.expire_le}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, expire_le: e.target.value }))}
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <input
              type="checkbox"
              checked={champs.est_actif}
              onChange={(e) => setChamps((c) => ({ ...c, est_actif: e.target.checked }))}
              className="h-4 w-4 rounded border-input"
            />
            Actif
          </label>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : promotion ? 'Enregistrer' : 'Créer la promotion'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
