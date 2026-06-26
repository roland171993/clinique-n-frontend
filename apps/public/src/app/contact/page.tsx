import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | Clinique N',
  description: "Contactez l'équipe Clinique N. Support disponible du lundi au vendredi.",
};

export default function PageContact() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-lg text-primary">🏥 Clinique N</Link>
          <Link href="/connexion" className="text-sm text-primary font-medium">Connexion</Link>
        </div>
      </header>

      <div className="container py-12 max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold">Nous contacter</h1>
          <p className="text-muted-foreground mt-3">Notre équipe vous répond sous 24h ouvrées</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Informations de contact */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Coordonnées</h2>
            <div className="space-y-4">
              {[
                { icone: Mail, libelle: 'Email', valeur: 'support@clinique-n.com' },
                { icone: Phone, libelle: 'Téléphone', valeur: '+33 1 00 00 00 00' },
                { icone: MapPin, libelle: 'Adresse', valeur: '1 rue de la Santé, 75001 Paris' },
                { icone: Clock, libelle: 'Horaires', valeur: 'Lundi–Vendredi : 9h–18h' },
              ].map((info) => (
                <div key={info.libelle} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <info.icone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{info.libelle}</p>
                    <p className="text-sm font-medium">{info.valeur}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="rounded-2xl border bg-card p-6 space-y-4">
            <h2 className="text-xl font-semibold">Envoyer un message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Prénom</label>
                  <input type="text" placeholder="Jean" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium">Nom</label>
                  <input type="text" placeholder="Dupont" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Email</label>
                <input type="email" placeholder="jean@email.com" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Sujet</label>
                <select className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  <option>Question générale</option>
                  <option>Problème technique</option>
                  <option>Facturation</option>
                  <option>Rendez-vous</option>
                  <option>Données personnelles (RGPD)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Message</label>
                <textarea rows={4} placeholder="Décrivez votre demande..." className="flex w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none" />
              </div>
              <button type="submit" className="w-full inline-flex h-9 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
