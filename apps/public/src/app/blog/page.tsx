import type { Metadata } from 'next';
import { ContenuBlog } from '@/composants/blog/contenu-blog';

export const metadata: Metadata = {
  title: 'Blog Santé | Clinique N',
  description: 'Conseils santé, actualités médicales et guides de nos médecins experts.',
};

export default function PageBlog() {
  return <ContenuBlog />;
}
