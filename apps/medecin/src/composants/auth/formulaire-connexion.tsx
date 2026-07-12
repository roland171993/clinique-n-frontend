'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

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
    console.log('[MEDECIN-CONNEXION] Tentative de connexion', {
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
      console.log('[MEDECIN-CONNEXION] Réponse reçue', {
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
        console.error('[MEDECIN-CONNEXION] Erreur', {
          date: dateFin,
          error: resultat.error,
        });
        setErreur('Email ou mot de passe incorrect');
        return;
      }

      if (resultat?.ok) {
        console.log('[MEDECIN-CONNEXION] Succès, redirection', {
          date: dateFin,
          destination: '/tableau-de-bord',
        });
        router.push('/tableau-de-bord');
        router.refresh();
      }
    } catch (error) {
      const dateErreur = new Date().toISOString();
      console.error('[MEDECIN-CONNEXION] Exception', {
        date: dateErreur,
        error: error instanceof Error ? error.message : 'Erreur inconnue',
      });
      setErreur('Une erreur est survenue');
    } finally {
      setChargement(false);
    }
  };

  return (
    <form onSubmit={gererSoumission} className="space-y-4">
      {erreur && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {erreur}
        </div>
      )}
      
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Email professionnel</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="medecin@clinique-n.com"
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          required
        />
      </div>
      
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Mot de passe</label>
        <input
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          placeholder="Votre mot de passe"
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          required
        />
      </div>
      
      <button
        type="submit"
        disabled={chargement}
        className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50"
      >
        {chargement ? 'Connexion...' : 'Se connecter'}
      </button>
      
      <p className="text-xs text-center text-muted-foreground">
        Réservé aux médecins et professionnels de santé certifiés
      </p>
    </form>
  );
}
