'use client';


import { useState } from 'react';
import Link from 'next/link';
import { useArticlesBlog, useCategoriesBlog } from '@/hooks/use-blog';
import { Chargement, Alerte } from '@clinique-n/ui';
import { Newspaper } from 'lucide-react';

export function ContenuBlog() {
  const [categorie, setCategorie] = useState<string | undefined>();
  const { data: categories } = useCategoriesBlog();
  const { data, isLoading, isError } = useArticlesBlog(
    categorie ? { page: 1, per_page: 12, category: categorie } : { page: 1, per_page: 12 },
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Blog Santé</h1>
          <p className="text-muted-foreground mt-2">Conseils de nos médecins, actualités médicales et guides de santé</p>
        </div>

        {categories && categories.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setCategorie(undefined)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                !categorie ? 'bg-primary text-primary-foreground' : 'border hover:bg-accent'
              }`}
            >
              Toutes
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategorie(cat.identifiant_url)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  categorie === cat.identifiant_url ? 'bg-primary text-primary-foreground' : 'border hover:bg-accent'
                }`}
              >
                {cat.nom}
              </button>
            ))}
          </div>
        )}

        {isLoading ? (
          <Chargement texte="Chargement des articles..." />
        ) : isError ? (
          <Alerte variante="destructif"><p>Impossible de charger les articles de blog.</p></Alerte>
        ) : data?.data.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Newspaper className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p>Aucun article publié pour le moment</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data?.data.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.identifiant_url}`}
                className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
              >
                {article.miniature ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={article.miniature} alt={article.titre} className="h-48 w-full object-cover" />
                ) : (
                  <div className="h-48 bg-primary/10 flex items-center justify-center text-5xl group-hover:bg-primary/15 transition-colors">🏥</div>
                )}
                <div className="p-5 space-y-2">
                  {article.category_name && (
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {article.category_name}
                    </span>
                  )}
                  <h3 className="font-semibold leading-tight group-hover:text-primary transition-colors">
                    {article.titre}
                  </h3>
                  {article.extrait && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{article.extrait}</p>
                  )}
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                    <span>{article.author_name ?? 'Clinique N'}</span>
                    <span>
                      {article.publie_le
                        ? new Date(article.publie_le).toLocaleDateString('fr-FR', { dateStyle: 'long' })
                        : ''}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
