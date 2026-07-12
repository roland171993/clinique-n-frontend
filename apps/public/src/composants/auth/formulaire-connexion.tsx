'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function FormulaireConnexion() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const gererSoumission = async (e: React.FormEvent) => {
    e.preventDefault();
    setChargement(true);
    setErreur(null);

    const dateDebut = new Date().toISOString();
    console.log('[PUBLIC-CONNEXION] Tentative de connexion', {
      date: dateDebut,
      payload: { email, motDePasse: '***hidden***' },
      provider: 'credentials',
    });

    try {
      const resultat = await signIn('credentials', {
        email,
        motDePasse,
        redirect: false,
      });

      const dateFin = new Date().toISOString();
      console.log('[PUBLIC-CONNEXION] Réponse reçue', {
        dateDebut,
        dateFin,
        duree: `${Date.parse(dateFin) - Date.parse(dateDebut)}ms`,
        resultat: {
          ok: resultat?.ok,
          status: resultat?.status,
          error: resultat?.error,
        },
      });

      if (resultat?.error) {
        console.error('[PUBLIC-CONNEXION] Erreur', {
          date: dateFin,
          error: resultat.error,
        });
        setErreur('Email ou mot de passe incorrect');
        return;
      }

      if (resultat?.ok) {
        console.log('[PUBLIC-CONNEXION] Succès, redirection', {
          date: dateFin,
          destination: '/mon-compte',
        });
        router.push('/mon-compte');
        router.refresh();
      }
    } catch (error) {
      const dateErreur = new Date().toISOString();
      console.error('[PUBLIC-CONNEXION] Exception', {
        date: dateErreur,
        error: error instanceof Error ? error.message : 'Erreur inconnue',
      });
      setErreur('Une erreur est survenue');
    } finally {
      setChargement(false);
    }
  };

  const gererOAuth = async (provider: 'google' | 'facebook') => {
    console.log(`[PUBLIC-CONNEXION] Tentative OAuth ${provider}`, {
      date: new Date().toISOString(),
      provider,
    });
    try {
      await signIn(provider, { callbackUrl: '/mon-compte' });
    } catch (error) {
      console.error(`[PUBLIC-CONNEXION] Erreur OAuth ${provider}`, {
        date: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Erreur inconnue',
      });
    }
  };

  return (
    <>
      <form onSubmit={gererSoumission} className="space-y-4">
        {erreur && (
          <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {erreur}
          </div>
        )}
        
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Adresse e-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Mot de passe</label>
            <Link href="/mot-de-passe-oublie" className="text-xs text-primary hover:underline">
              Mot de passe oublié ?
            </Link>
          </div>
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            placeholder="Votre mot de passe"
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={chargement}
          className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {chargement ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
      
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">ou continuer avec</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => gererOAuth('google')}
          className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent transition-colors gap-2"
        >
          🔵 Google
        </button>
        <button
          onClick={() => gererOAuth('facebook')}
          className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent transition-colors gap-2"
        >
          🔷 Facebook
        </button>
      </div>
      
      <p className="text-center text-sm">
        <span className="text-muted-foreground">Pas encore de compte ? </span>
        <Link href="/inscription" className="text-primary hover:underline font-medium">
          S&apos;inscrire
        </Link>
      </p>
    </>
  );
}
