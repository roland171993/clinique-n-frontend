'use client';

import { useEffect, useState } from 'react';
import { useMonProfil, useModifierProfil, useChangerMotDePasse, ClientApiError } from '@/hooks/use-profil';
import { Chargement, Alerte, Bouton, ChampSaisie, Badge } from '@clinique-n/ui';

export function FormulaireProfil() {
  const { data: profil, isLoading, isError } = useMonProfil();
  const { mutate: modifier, isPending: enregistrement, isSuccess, isError: erreurModif } = useModifierProfil();

  const [nom, setNom] = useState('');
  const [telephone, setTelephone] = useState('');

  useEffect(() => {
    if (profil) {
      setNom(profil.nom ?? '');
      setTelephone(profil.telephone ?? '');
    }
  }, [profil]);

  if (isLoading) return <Chargement texte="Chargement de votre profil..." />;
  if (isError || !profil) {
    return <Alerte variante="destructif"><p>Impossible de charger votre profil.</p></Alerte>;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Informations personnelles</h2>
          {profil.roles.map((r) => <Badge key={r} variante="info">{r}</Badge>)}
        </div>

        <form
          className="space-y-4"
          onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            modifier({ nom, telephone: telephone || null });
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <ChampSaisie etiquette="Nom complet" value={nom} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNom(e.target.value)} required minLength={2} />
            <ChampSaisie etiquette="Email" value={profil.courriel} disabled messageAide="L'email ne peut pas être modifié" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <ChampSaisie
              etiquette="Téléphone"
              type="tel"
              value={telephone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTelephone(e.target.value)}
              placeholder="+237 6XX XXX XXX"
            />
            <ChampSaisie
              etiquette="Membre depuis"
              value={new Date(profil.created_at).toLocaleDateString('fr-FR', { dateStyle: 'long' })}
              disabled
            />
          </div>

          {isSuccess && <Alerte variante="succes"><p>Profil mis à jour avec succès.</p></Alerte>}
          {erreurModif && <Alerte variante="destructif"><p>Impossible d&apos;enregistrer les modifications.</p></Alerte>}

          <div className="flex justify-end">
            <Bouton type="submit" disabled={enregistrement}>
              {enregistrement ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </Bouton>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border bg-card p-6 space-y-3">
        <h2 className="font-semibold">État du compte</h2>
        <div className="grid gap-3 sm:grid-cols-3 text-sm">
          <div className="rounded-xl border p-3">
            <p className="text-muted-foreground text-xs">Email vérifié</p>
            <p className="font-medium mt-1">{profil.courriel_verifie_le ? '✅ Oui' : '❌ Non'}</p>
          </div>
          <div className="rounded-xl border p-3">
            <p className="text-muted-foreground text-xs">Authentification à deux facteurs</p>
            <p className="font-medium mt-1">{profil.totp_actif ? '✅ Activée' : '⚪ Désactivée'}</p>
          </div>
          <div className="rounded-xl border p-3">
            <p className="text-muted-foreground text-xs">Compte actif</p>
            <p className="font-medium mt-1">{profil.est_actif ? '✅ Oui' : '❌ Non'}</p>
          </div>
        </div>
      </div>

      <FormulaireMotDePasse />
    </div>
  );
}

function FormulaireMotDePasse() {
  const { mutate: changer, isPending, isSuccess, error, reset } = useChangerMotDePasse();
  const [motDePasseActuel, setMotDePasseActuel] = useState('');
  const [nouveauMotDePasse, setNouveauMotDePasse] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreurLocale, setErreurLocale] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-4">
      <h2 className="font-semibold">Changer mon mot de passe</h2>
      <form
        className="space-y-4"
        onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          setErreurLocale(null);
          reset();
          if (nouveauMotDePasse !== confirmation) {
            setErreurLocale('Les deux mots de passe ne correspondent pas.');
            return;
          }
          changer(
            { mot_de_passe_actuel: motDePasseActuel, nouveau_mot_de_passe: nouveauMotDePasse },
            {
              onSuccess: () => {
                setMotDePasseActuel('');
                setNouveauMotDePasse('');
                setConfirmation('');
              },
            },
          );
        }}
      >
        <ChampSaisie
          etiquette="Mot de passe actuel"
          type="password"
          value={motDePasseActuel}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMotDePasseActuel(e.target.value)}
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <ChampSaisie
            etiquette="Nouveau mot de passe"
            type="password"
            value={nouveauMotDePasse}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNouveauMotDePasse(e.target.value)}
            required
            minLength={8}
          />
          <ChampSaisie
            etiquette="Confirmer le nouveau mot de passe"
            type="password"
            value={confirmation}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmation(e.target.value)}
            required
            minLength={8}
          />
        </div>

        {erreurLocale && <Alerte variante="destructif"><p>{erreurLocale}</p></Alerte>}
        {isSuccess && <Alerte variante="succes"><p>Mot de passe modifié avec succès.</p></Alerte>}
        {error && (
          <Alerte variante="destructif">
            <p>{error instanceof ClientApiError ? error.message : 'Mot de passe actuel incorrect.'}</p>
          </Alerte>
        )}

        <div className="flex justify-end">
          <Bouton type="submit" disabled={isPending}>
            {isPending ? 'Modification...' : 'Modifier le mot de passe'}
          </Bouton>
        </div>
      </form>
    </div>
  );
}
