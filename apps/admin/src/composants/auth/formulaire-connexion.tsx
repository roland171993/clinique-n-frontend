'use client';

import { useState } from 'react';
import { Bouton, ChampSaisie, Alerte } from '@clinique-n/ui';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

/** Formulaire de connexion administrateur */
export default function FormulaireConnexion() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);
  const [chargementEnCours, setChargementEnCours] = useState(false);
  const [messageErreur, setMessageErreur] = useState<string | null>(null);

  const gererSoumission = async (evenement: React.FormEvent<HTMLFormElement>) => {
    evenement.preventDefault();
    setChargementEnCours(true);
    setMessageErreur(null);

    try {
      // TODO: Intégrer next-auth signIn au Sprint 1
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // signIn('credentials', { email, password: motDePasse, redirectTo: '/tableau-de-bord' })
    } catch {
      setMessageErreur('Email ou mot de passe incorrect. Veuillez réessayer.');
    } finally {
      setChargementEnCours(false);
    }
  };

  return (
    <form onSubmit={gererSoumission} className="space-y-4">
      {messageErreur && (
        <Alerte variante="destructif">
          <p className="text-sm">{messageErreur}</p>
        </Alerte>
      )}

      <ChampSaisie
        etiquette="Adresse e-mail"
        type="email"
        placeholder="admin@clinique-n.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        autoComplete="email"
      />

      <div className="relative">
        <ChampSaisie
          etiquette="Mot de passe"
          type={afficherMotDePasse ? 'text' : 'password'}
          placeholder="Votre mot de passe"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
          autoComplete="current-password"
        />
        <button
          type="button"
          onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
          className="absolute right-3 top-8 text-muted-foreground hover:text-foreground"
          aria-label={afficherMotDePasse ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
        >
          {afficherMotDePasse ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="rounded border-input" />
          <span className="text-muted-foreground">Rester connecté</span>
        </label>
        <a href="/mot-de-passe-oublie" className="text-primary hover:underline">
          Mot de passe oublié ?
        </a>
      </div>

      <Bouton type="submit" className="w-full" disabled={chargementEnCours}>
        {chargementEnCours ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Connexion en cours...
          </>
        ) : (
          'Se connecter'
        )}
      </Bouton>

      {/* Connexion sociale */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">ou continuer avec</span>
        </div>
      </div>

      <Bouton
        type="button"
        variante="contour"
        className="w-full"
        onClick={() => {/* TODO: signIn('google') */}}
      >
        🔵 Google
      </Bouton>
    </form>
  );
}
