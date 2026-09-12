import type { Metadata } from 'next';
import { ListeArticles } from '@/composants/blog/liste-articles';

export const metadata: Metadata = { title: 'Blog | Clinique N Admin' };

export default function PageBlog() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Blog</h1>
        <p className="text-muted-foreground">Gérez les articles publiés sur le site public</p>
      </div>
      <ListeArticles />
    </div>
  );
}
