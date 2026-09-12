'use client';
// Formulaire de création/édition d'une clinique — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import { getSession } from 'next-auth/react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { Clinique } from '@clinique-n/client-api';
import { ClientApiError } from '@clinique-n/client-api';
import { useCreerClinique, useMettreAJourClinique } from '@/hooks/use-cliniques';

interface PropsFormulaireClinique {
  ouvert: boolean;
  onFermer: () => void;
  clinique?: Clinique | null | undefined;
}

function slugifier(texte: string): string {
  return texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const ETAT_INITIAL = {
  nom: '', identifiant_url: '', description: '', adresse: '',
  telephone: '', courriel: '', site_web: '', taux_commission: '10',
};

export function FormulaireClinique({ ouvert, onFermer, clinique }: PropsFormulaireClinique) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [slugModifieManuellement, setSlugModifieManuellement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const { mutate: creer, isPending: creationEnCours } = useCreerClinique();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourClinique();
  const enCours = creationEnCours || majEnCours;

  useEffect(() => {
    if (ouvert) {
      if (clinique) {
        setChamps({
          nom: clinique.nom,
          identifiant_url: clinique.identifiant_url,
          description: clinique.description ?? '',
          adresse: clinique.adresse ?? '',
          telephone: clinique.telephone ?? '',
          courriel: clinique.courriel ?? '',
          site_web: clinique.site_web ?? '',
          taux_commission: clinique.taux_commission,
        });
        setSlugModifieManuellement(true);
      } else {
        setChamps(ETAT_INITIAL);
        setSlugModifieManuellement(false);
      }
      setErreur(null);
    }
  }, [ouvert, clinique]);

  function gererChangementNom(nom: string) {
    setChamps((c) => ({
      ...c,
      nom,
      identifiant_url: slugModifieManuellement ? c.identifiant_url : slugifier(nom),
    }));
  }

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    if (!champs.nom.trim() || !champs.identifiant_url.trim()) {
      setErreur('Le nom et l\'identifiant URL sont requis.');
      return;
    }

    const corpsCommun = {
      nom: champs.nom.trim(),
      identifiant_url: champs.identifiant_url.trim(),
      description: champs.description.trim() || undefined,
      adresse: champs.adresse.trim() || undefined,
      telephone: champs.telephone.trim() || undefined,
      courriel: champs.courriel.trim() || undefined,
      site_web: champs.site_web.trim() || undefined,
      taux_commission: champs.taux_commission ? Number(champs.taux_commission) : undefined,
    };

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    if (clinique) {
      mettreAJour(
        { id: clinique.id, corps: corpsCommun },
        { onSuccess: surSucces, onError: surErreur },
      );
    } else {
      // NOTE : le hook useSession() peut renvoyer une session non encore hydratée
      // au moment de la soumission — on interroge la session à la demande via
      // getSession() (identique au mécanisme utilisé par le client API pour le jeton).
      const session = await getSession();
      const idProprietaire = session?.utilisateur?.id;
      if (!idProprietaire) {
        setErreur('Impossible de déterminer le propriétaire (session introuvable).');
        return;
      }
      creer(
        { ...corpsCommun, id_proprietaire: idProprietaire },
        { onSuccess: surSucces, onError: surErreur },
      );
    }
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogueTitre>{clinique ? 'Modifier la clinique' : 'Nouvelle clinique'}</DialogueTitre>
        <DialogueDescription>
          {clinique
            ? `Mise à jour de « ${clinique.nom} »`
            : "Créez un nouvel établissement de santé sur la plateforme."}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && (
            <Alerte variante="destructif"><p>{erreur}</p></Alerte>
          )}

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Nom *"
              value={champs.nom}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => gererChangementNom(e.target.value)}
              required
            />
            <ChampSaisie
              etiquette="Identifiant URL (slug) *"
              value={champs.identifiant_url}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setSlugModifieManuellement(true);
                setChamps((c) => ({ ...c, identifiant_url: e.target.value }));
              }}
              messageAide="Généré automatiquement à partir du nom, modifiable"
              required
            />
          </div>

          <ChampSaisie
            etiquette="Description"
            value={champs.description}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, description: e.target.value }))}
          />

          <ChampSaisie
            etiquette="Adresse"
            value={champs.adresse}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, adresse: e.target.value }))}
          />

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Téléphone"
              value={champs.telephone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, telephone: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Courriel"
              type="email"
              value={champs.courriel}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, courriel: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Site web"
              value={champs.site_web}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, site_web: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Taux de commission (%)"
              type="number"
              step="0.01"
              min="0"
              max="100"
              value={champs.taux_commission}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, taux_commission: e.target.value }))}
            />
          </div>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : clinique ? 'Enregistrer' : 'Créer la clinique'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
