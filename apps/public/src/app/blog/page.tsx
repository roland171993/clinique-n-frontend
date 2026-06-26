import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog Santé | Clinique N',
  description: 'Conseils santé, actualités médicales et guides de nos médecins experts.',
};

/** Page Blog — RSC pour un meilleur SEO */
export default function PageBlog() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Blog Santé</h1>
          <p className="text-muted-foreground mt-2">Conseils de nos médecins, actualités médicales et guides de santé</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <article key={i} className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="h-48 bg-primary/10 flex items-center justify-center text-5xl group-hover:bg-primary/15 transition-colors">🏥</div>
              <div className="p-5 space-y-2">
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Santé générale</span>
                <h3 className="font-semibold leading-tight group-hover:text-primary transition-colors">
                  Article de blog #{i + 1} — Données de l&apos;API Python
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Extrait de l&apos;article. Les données seront chargées depuis l&apos;API Python FastAPI (/blog/articles) au Sprint 2.
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                  <span>Dr. Exemple</span>
                  <span>22 juin 2026</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
