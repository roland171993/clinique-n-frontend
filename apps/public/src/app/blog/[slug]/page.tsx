'use client';

import { use } from 'react';
import Link from 'next/link';
import { useArticleBlog } from '@/hooks/use-blog';
import { Chargement, Alerte } from '@clinique-n/ui';

export default function PageArticleBlog({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { data: article, isLoading, isError } = useArticleBlog(slug);

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 max-w-3xl space-y-6">
        <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">← Retour au blog</Link>

        {isLoading ? (
          <Chargement texte="Chargement de l'article..." />
        ) : isError || !article ? (
          <Alerte variante="destructif"><p>Cet article est introuvable.</p></Alerte>
        ) : (
          <article className="space-y-4">
            {article.category_name && (
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                {article.category_name}
              </span>
            )}
            <h1 className="text-3xl font-bold">{article.titre}</h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>{article.author_name ?? 'Clinique N'}</span>
              {article.publie_le && (
                <span>{new Date(article.publie_le).toLocaleDateString('fr-FR', { dateStyle: 'long' })}</span>
              )}
              <span>· {article.vues} vue{article.vues > 1 ? 's' : ''}</span>
            </div>
            {article.miniature && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={article.miniature} alt={article.titre} className="rounded-2xl w-full max-h-96 object-cover" />
            )}
            <div className="prose prose-sm max-w-none whitespace-pre-wrap">{article.contenu}</div>
          </article>
        )}
      </div>
    </div>
  );
}
