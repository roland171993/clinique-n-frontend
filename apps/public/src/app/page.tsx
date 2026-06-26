import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, Calendar, Shield, Star, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clinique N — Votre Santé, Notre Priorité',
  description: 'Trouvez un médecin et prenez rendez-vous en ligne facilement sur Clinique N.',
};

/** Page d'accueil publique — React Server Component (SEO optimisé) */
export default function PageAccueil() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation principale */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
            🏥 <span>Clinique N</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/medecins" className="text-muted-foreground hover:text-foreground transition-colors">
              Médecins
            </Link>
            <Link href="/cliniques" className="text-muted-foreground hover:text-foreground transition-colors">
              Cliniques
            </Link>
            <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
              Blog santé
            </Link>
            <Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Se connecter
            </Link>
            <Link
              href="/inscription"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Créer un compte
            </Link>
          </div>
        </div>
      </header>

      {/* Section Hero */}
      <section className="relative py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-white">
        <div className="container text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center rounded-full border bg-background px-4 py-1.5 text-sm font-medium mb-4">
            ✨ Plateforme médicale certifiée — 2 847 patients satisfaits
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Votre santé,{' '}
            <span className="text-primary">notre priorité</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Trouvez le médecin qu&apos;il vous faut, prenez rendez-vous en quelques clics et suivez
            votre santé en toute sécurité avec un chiffrement AES-256.
          </p>

          {/* Barre de recherche principale */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8 max-w-xl mx-auto">
            <div className="flex flex-1 items-center rounded-xl border bg-white shadow-sm px-4 gap-2">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                type="search"
                placeholder="Spécialité, médecin, clinique..."
                className="flex-1 py-3 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <Link
              href="/medecins"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              Rechercher
            </Link>
          </div>

          {/* Indicateurs de confiance */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-muted-foreground">
            {[
              { icone: CheckCircle, texte: 'Médecins certifiés' },
              { icone: Shield, texte: 'Données chiffrées RGPD' },
              { icone: Calendar, texte: 'Réservation instantanée' },
            ].map((item) => (
              <div key={item.texte} className="flex items-center gap-2">
                <item.icone className="h-4 w-4 text-green-500" />
                {item.texte}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Fonctionnalités */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Pourquoi choisir Clinique N ?</h2>
            <p className="text-muted-foreground mt-2">Une plateforme pensée pour votre santé et votre tranquillité</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icone: Calendar, titre: 'Réservation instantanée', description: 'Créneaux disponibles en temps réel (cache Redis). Réservez en moins de 2 minutes avec paiement intégré.' },
              { icone: Shield, titre: 'Données 100% sécurisées', description: 'Vos données médicales sont chiffrées AES-256, conformes RGPD. Personne ne peut y accéder sans votre consentement.' },
              { icone: Star, titre: 'Médecins certifiés', description: 'Tous nos médecins sont vérifiés, diplômés et notés par les patients. Consultez les avis avant de réserver.' },
            ].map((fonctionnalite) => (
              <div key={fonctionnalite.titre} className="text-center p-8 rounded-2xl border bg-card hover:shadow-lg transition-shadow">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <fonctionnalite.icone className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{fonctionnalite.titre}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{fonctionnalite.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl font-bold">Prêt à prendre soin de votre santé ?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            Rejoignez des milliers de patients qui font confiance à Clinique N pour leur suivi médical.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/inscription"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-8 text-sm font-semibold text-primary hover:bg-white/90 transition-colors"
            >
              Créer un compte gratuit
            </Link>
            <Link
              href="/medecins"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-white/30 px-8 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Trouver un médecin
            </Link>
          </div>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="border-t bg-card py-10">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4 mb-8">
            <div>
              <p className="font-bold text-lg mb-3">🏥 Clinique N</p>
              <p className="text-sm text-muted-foreground">Plateforme de santé multimodule. Votre santé, notre priorité.</p>
            </div>
            {[
              { titre: 'Services', liens: [{ href: '/medecins', texte: 'Trouver un médecin' }, { href: '/cliniques', texte: 'Nos cliniques' }, { href: '/reservation', texte: 'Prendre RDV' }] },
              { titre: 'Informations', liens: [{ href: '/blog', texte: 'Blog santé' }, { href: '/faq', texte: 'FAQ' }, { href: '/contact', texte: 'Contact' }] },
              { titre: 'Légal', liens: [{ href: '/mentions-legales', texte: 'Mentions légales' }, { href: '/confidentialite', texte: 'Confidentialité' }, { href: '/cgu', texte: 'CGU' }] },
            ].map((colonne) => (
              <div key={colonne.titre}>
                <p className="font-semibold mb-3">{colonne.titre}</p>
                <ul className="space-y-2">
                  {colonne.liens.map((lien) => (
                    <li key={lien.href}>
                      <Link href={lien.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {lien.texte}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2026 Clinique N. Tous droits réservés.</p>
            <p>Chiffrement AES-256 · Conformité RGPD · Hébergement sécurisé</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
