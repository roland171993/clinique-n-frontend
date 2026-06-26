import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Star, Clock } from 'lucide-react';

interface PropsPage {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PropsPage): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Profil Médecin #${id} | Clinique N`,
    description: 'Consultez le profil du médecin, ses avis et prenez rendez-vous en ligne.',
  };
}

export default async function PageProfilMedecin({ params }: PropsPage) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation fil d'ariane */}
      <div className="border-b py-3">
        <div className="container text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Accueil</Link>
          {' / '}
          <Link href="/medecins" className="hover:text-foreground">Médecins</Link>
          {' / '}
          <span>Dr. Prénom Nom #{id}</span>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Informations médecin */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-start gap-6">
                <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center text-5xl shrink-0">👨‍⚕️</div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold">Dr. Prénom Nom #{id}</h1>
                  <p className="text-primary font-semibold">Médecin Généraliste</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold">4.8</span>
                    <span className="text-muted-foreground text-sm">(127 avis)</span>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Paris, France</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Disponible aujourd&apos;hui</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground border-t pt-4">
                Médecin généraliste avec 15 ans d&apos;expérience, spécialisé dans le suivi des maladies
                chroniques. Membre de la Société Française de Médecine Générale. Les données de consultation
                sont chiffrées AES-256.
              </p>
            </div>

            {/* Services */}
            <div className="rounded-2xl border bg-card p-6">
              <h3 className="font-semibold mb-4">Services proposés</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { service: 'Consultation générale', prix: '50€', duree: '20 min' },
                  { service: 'Suivi diabète', prix: '65€', duree: '30 min' },
                  { service: 'Bilan de santé', prix: '80€', duree: '45 min' },
                  { service: 'Téléconsultation', prix: '40€', duree: '15 min' },
                ].map((s) => (
                  <div key={s.service} className="flex items-center justify-between rounded-xl border p-3">
                    <div>
                      <p className="text-sm font-medium">{s.service}</p>
                      <p className="text-xs text-muted-foreground">{s.duree}</p>
                    </div>
                    <span className="text-sm font-semibold text-primary">{s.prix}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Prise de RDV */}
          <div className="sticky top-20 space-y-4">
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h3 className="font-semibold mb-4">📅 Prendre rendez-vous</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium block mb-1.5">Service</label>
                  <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring">
                    <option>Consultation générale — 50€</option>
                    <option>Suivi diabète — 65€</option>
                    <option>Bilan de santé — 80€</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1.5">Date</label>
                  <input type="date" className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-2">Créneaux disponibles</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['09:00', '10:30', '14:00', '15:30', '16:00', '17:30'].map((h) => (
                      <button key={h} className="rounded-lg border px-2 py-2 text-xs font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
                <button className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                  Confirmer le rendez-vous
                </button>
                <p className="text-xs text-center text-muted-foreground">
                  Annulation gratuite jusqu&apos;à 24h avant le RDV
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
