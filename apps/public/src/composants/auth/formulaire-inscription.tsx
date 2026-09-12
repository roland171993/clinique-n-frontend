'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const URL_API = process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000';
const VERSION_API = process.env.NEXT_PUBLIC_VERSION_API ?? 'api';

export default function FormulaireInscription() {
  const router = useRouter();
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [confirmationMotDePasse, setConfirmationMotDePasse] = useState('');
  const [accepteConditions, setAccepteConditions] = useState(false);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const gererSoumission = async (e: React.FormEvent) => {
    e.preventDefault();
    setErreur(null);

    if (motDePasse.length < 8) {
      setErreur('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }
    if (motDePasse !== confirmationMotDePasse) {
      setErreur('Les mots de passe ne correspondent pas');
      return;
    }
    if (!accepteConditions) {
      setErreur('Vous devez accepter les conditions d\'utilisation');
      return;
    }

    setChargement(true);
    try {
      // Note : le backend n'attend qu'un champ "nom" complet (pas de prénom séparé)
      const nomComplet = [prenom, nom].filter(Boolean).join(' ').trim();

      const reponse = await fetch(`${URL_API}/${VERSION_API}/auth/inscription`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: nomComplet,
          courriel: email,
          mot_de_passe: motDePasse,
          telephone: telephone || undefined,
        }),
      });

      if (!reponse.ok) {
        const donneesErreur = await reponse.json().catch(() => null);
        const message = donneesErreur?.detail
          ? (Array.isArray(donneesErreur.detail)
            ? donneesErreur.detail.map((d: { msg?: string }) => d.msg).join(', ')
            : String(donneesErreur.detail))
          : 'Une erreur est survenue lors de la création du compte';
        setErreur(message);
        return;
      }

      // Compte créé : on connecte automatiquement l'utilisateur
      const resultatConnexion = await signIn('credentials', {
        email,
        motDePasse,
        redirect: false,
      });

      if (resultatConnexion?.error) {
        // Le compte est créé mais la connexion auto a échoué : direction connexion manuelle
        router.push('/connexion');
        return;
      }

      router.push('/mon-compte');
      router.refresh();
    } catch {
      setErreur('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setChargement(false);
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

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Prénom</label>
            <input
              type="text"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              placeholder="Jean"
              className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Nom</label>
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Dupont"
              className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              required
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Adresse e-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jean.dupont@email.com"
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Téléphone</label>
          <input
            type="tel"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            placeholder="+33 6 00 00 00 00"
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Mot de passe</label>
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            placeholder="Minimum 8 caractères"
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Confirmer le mot de passe</label>
          <input
            type="password"
            value={confirmationMotDePasse}
            onChange={(e) => setConfirmationMotDePasse(e.target.value)}
            placeholder="Répétez votre mot de passe"
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        <label className="flex items-start gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={accepteConditions}
            onChange={(e) => setAccepteConditions(e.target.checked)}
            className="mt-0.5 rounded border-input"
          />
          <span className="text-muted-foreground">
            J&apos;accepte les{' '}
            <Link href="/cgu" className="text-primary hover:underline">conditions d&apos;utilisation</Link>
            {' '}et la{' '}
            <Link href="/confidentialite" className="text-primary hover:underline">politique de confidentialité</Link>
          </span>
        </label>
        <button
          type="submit"
          disabled={chargement}
          className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {chargement ? 'Création du compte...' : 'Créer mon compte'}
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">ou s&apos;inscrire avec</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => signIn('google', { callbackUrl: '/mon-compte' })}
          className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent gap-2"
        >
          🔵 Google
        </button>
        <button
          type="button"
          onClick={() => signIn('facebook', { callbackUrl: '/mon-compte' })}
          className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent gap-2"
        >
          🔷 Facebook
        </button>
      </div>
      <p className="text-center text-sm">
        <span className="text-muted-foreground">Déjà un compte ? </span>
        <Link href="/connexion" className="text-primary hover:underline font-medium">Se connecter</Link>
      </p>
    </>
  );
}
