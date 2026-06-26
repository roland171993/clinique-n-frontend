import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'FAQ — Questions Fréquentes | Clinique N',
  description: 'Retrouvez les réponses aux questions les plus fréquentes sur Clinique N.',
};

/** Page FAQ — RSC, données depuis API Python (/faq) au Sprint 2 */
export default function PageFaq() {
  const categoriesFaq = [
    {
      categorie: 'Rendez-vous',
      questions: [
        { q: 'Comment prendre un rendez-vous ?', r: 'Recherchez un médecin par spécialité ou ville, sélectionnez un créneau disponible et confirmez votre réservation avec paiement sécurisé.' },
        { q: 'Puis-je annuler mon rendez-vous ?', r: 'Oui. Annulation gratuite plus de 24h avant le RDV (remboursement 100%). Entre 6h et 24h avant : remboursement 50%. Moins de 6h avant : aucun remboursement.' },
        { q: 'Comment modifier un rendez-vous ?', r: 'Rendez-vous dans votre espace patient > Mes rendez-vous > sélectionnez le RDV et cliquez sur "Modifier".' },
      ],
    },
    {
      categorie: 'Paiement',
      questions: [
        { q: 'Quels modes de paiement sont acceptés ?', r: 'Nous acceptons Stripe (cartes bancaires, Apple Pay, Google Pay), PayPal, Paystack et Flutterwave pour les marchés africains.' },
        { q: 'Mes données bancaires sont-elles sécurisées ?', r: 'Oui. Nous ne stockons jamais vos données bancaires. Tous les paiements sont traités directement par nos partenaires certifiés PCI-DSS.' },
      ],
    },
    {
      categorie: 'Données médicales',
      questions: [
        { q: 'Mes données médicales sont-elles confidentielles ?', r: 'Absolument. Toutes vos données médicales (symptômes, diagnostics, ordonnances) sont chiffrées AES-256 et accessibles uniquement par vous et votre médecin.' },
        { q: 'Clinique N est-il conforme au RGPD ?', r: "Oui. Clinique N est entièrement conforme au RGPD. Vous pouvez demander l'export ou la suppression de vos données depuis votre espace patient." },
      ],
    },
    {
      categorie: 'Compte',
      questions: [
        { q: 'Comment créer un compte ?', r: 'Cliquez sur "Créer un compte", renseignez vos informations et validez votre email. Vous pouvez aussi vous connecter via Google ou Facebook.' },
        { q: "J'ai oublié mon mot de passe, que faire ?", r: 'Cliquez sur "Mot de passe oublié" sur la page de connexion. Un lien de réinitialisation sera envoyé à votre adresse email.' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-lg text-primary">🏥 Clinique N</Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/medecins" className="text-muted-foreground hover:text-foreground">Médecins</Link>
            <Link href="/blog" className="text-muted-foreground hover:text-foreground">Blog</Link>
            <Link href="/connexion" className="text-primary font-medium">Connexion</Link>
          </nav>
        </div>
      </header>

      <div className="container py-12 max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold">Questions Fréquentes</h1>
          <p className="text-muted-foreground mt-3">Tout ce que vous devez savoir sur Clinique N</p>
        </div>

        <div className="space-y-8">
          {categoriesFaq.map((categorie) => (
            <div key={categorie.categorie}>
              <h2 className="text-lg font-semibold mb-4 text-primary border-b pb-2">{categorie.categorie}</h2>
              <div className="space-y-4">
                {categorie.questions.map((item) => (
                  <details key={item.q} className="group rounded-xl border bg-card">
                    <summary className="flex cursor-pointer items-center justify-between p-4 font-medium list-none">
                      <span>{item.q}</span>
                      <span className="text-muted-foreground group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
                      {item.r}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-primary/5 border p-6 text-center">
          <p className="font-medium">Vous n&apos;avez pas trouvé votre réponse ?</p>
          <p className="text-sm text-muted-foreground mt-1">Notre équipe est disponible du lundi au vendredi, 9h-18h</p>
          <Link href="/contact" className="inline-flex mt-4 h-9 items-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Contactez-nous
          </Link>
        </div>
      </div>
    </div>
  );
}
