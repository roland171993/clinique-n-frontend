'use client';


import Link from 'next/link';
import { useFaqs } from '@/hooks/use-faq';
import { Chargement, Alerte } from '@clinique-n/ui';
import type { QuestionFrequente } from '@clinique-n/client-api';

export function ContenuFaq() {
  const { data, isLoading, isError } = useFaqs();

  const categories = new Map<string, QuestionFrequente[]>();
  if (data) {
    for (const faq of data.data) {
      const cle = faq.category ?? 'Général';
      if (!categories.has(cle)) categories.set(cle, []);
      categories.get(cle)!.push(faq);
    }
  }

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

        {isLoading ? (
          <Chargement texte="Chargement de la FAQ..." />
        ) : isError ? (
          <Alerte variante="destructif"><p>Impossible de charger la FAQ.</p></Alerte>
        ) : data?.data.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">Aucune question fréquente pour le moment.</p>
        ) : (
          <div className="space-y-8">
            {Array.from(categories.entries()).map(([nomCategorie, questions]) => (
              <div key={nomCategorie}>
                <h2 className="text-lg font-semibold mb-4 text-primary border-b pb-2">{nomCategorie}</h2>
                <div className="space-y-4">
                  {questions.map((item) => (
                    <details key={item.id} className="group rounded-xl border bg-card">
                      <summary className="flex cursor-pointer items-center justify-between p-4 font-medium list-none">
                        <span>{item.question}</span>
                        <span className="text-muted-foreground group-open:rotate-180 transition-transform">▼</span>
                      </summary>
                      <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
                        {item.reponse}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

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
