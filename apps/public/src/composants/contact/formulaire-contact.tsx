'use client';

import { useState } from 'react';

/**
 * Il n'existe aucun module "contact" côté backend Python (aucune route
 * /contact n'est exposée) — il n'y a donc rien à appeler pour envoyer ce
 * formulaire côté serveur. Plutôt que de simuler un envoi silencieux qui
 * ne fait rien, on ouvre le client mail de l'utilisateur avec le message
 * pré-rempli : c'est honnête et ça délivre réellement le message.
 */
export function FormulaireContact() {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [sujet, setSujet] = useState('Question générale');
  const [message, setMessage] = useState('');

  return (
    <form
      className="space-y-4"
      onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const corps = `Nom : ${prenom} ${nom}\nEmail : ${email}\n\n${message}`;
        window.location.href = `mailto:support@clinique-n.com?subject=${encodeURIComponent(`[${sujet}] Contact site`)}&body=${encodeURIComponent(corps)}`;
      }}
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Prénom</label>
          <input
            type="text"
            placeholder="Jean"
            value={prenom}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrenom(e.target.value)}
            required
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Nom</label>
          <input
            type="text"
            placeholder="Dupont"
            value={nom}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNom(e.target.value)}
            required
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          placeholder="jean@email.com"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          required
          className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Sujet</label>
        <select
          value={sujet}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSujet(e.target.value)}
          className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option>Question générale</option>
          <option>Problème technique</option>
          <option>Facturation</option>
          <option>Rendez-vous</option>
          <option>Données personnelles (RGPD)</option>
        </select>
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Message</label>
        <textarea
          rows={4}
          placeholder="Décrivez votre demande..."
          value={message}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
          required
          className="flex w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex h-9 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Envoyer le message
      </button>
      <p className="text-xs text-muted-foreground text-center">
        Ouvre votre messagerie pour envoyer ce message à support@clinique-n.com
      </p>
    </form>
  );
}
