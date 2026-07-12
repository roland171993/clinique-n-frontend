'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Bouton, ChampSaisie, Alerte } from '@clinique-n/ui';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

/** Formulaire de connexion administrateur */
export default function FormulaireConnexion() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false);
  const [chargementEnCours, setChargementEnCours] = useState(false);
  const [messageErreur, setMessageErreur] = useState<string | null>(null);

  const gererSoumission = async (evenement: React.FormEvent<HTMLFormElement>) => {
    evenement.preventDefault();
    setChargementEnCours(true);
    setMessageErreur(null);

    const dateDebut = new Date().toISOString();
    const payload = { email, motDePasse: '***hidden***' };
    
    console.log('[CONNEXION] Tentative de connexion', {
      date: dateDebut,
      payload,
      provider: 'credentials',
    });

    try {
      const resultat = await signIn('credentials', {
        email,
        motDePasse,
        redirect: false,
      });

      const dateFin = new Date().toISOString();
      
      console.log('[CONNEXION] Réponse reçue', {
        dateDebut,
        dateFin,
        duree: `${Date.parse(dateFin) - Date.parse(dateDebut)}ms`,
        resultat: {
          ok: resultat?.ok,
          status: resultat?.status,
          error: resultat?.error,
          url: resultat?.url,
        },
      });

      if (resultat?.error) {
        console.error('[CONNEXION] Erreur d\'authentification', {
          date: dateFin,
          error: resultat.error,
          status: resultat.status,
        });
        setMessageErreur('Email ou mot de passe incorrect. Veuillez réessayer.');
        return;
      }

      if (resultat?.ok) {
        console.log('[CONNEXION] Connexion réussie, redirection...', {
          date: dateFin,
          destination: '/tableau-de-bord',
        });
        router.push('/tableau-de-bord');
        router.refresh();
      }
    } catch (error) {
      const dateErreur = new Date().toISOString();
      console.error('[CONNEXION] Exception capturée', {
        date: dateErreur,
        error: error instanceof Error ? error.message : 'Erreur inconnue',
        stack: error instanceof Error ? error.stack : undefined,
      });
      setMessageErreur('Une erreur est survenue. Veuillez réessayer.');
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
        onClick={async () => {
          console.log('[CONNEXION] Tentative connexion Google', {
            date: new Date().toISOString(),
            provider: 'google',
          });
          try {
            await signIn('google', { callbackUrl: '/tableau-de-bord' });
          } catch (error) {
            console.error('[CONNEXION] Erreur Google OAuth', {
              date: new Date().toISOString(),
              error: error instanceof Error ? error.message : 'Erreur inconnue',
            });
          }
        }}
      >
        🔵 Google
      </Bouton>
    </form>
  );
}
