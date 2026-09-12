import type { Metadata } from 'next';
import { ContenuFaq } from '@/composants/faq/contenu-faq';

export const metadata: Metadata = {
  title: 'FAQ — Questions Fréquentes | Clinique N',
  description: 'Retrouvez les réponses aux questions les plus fréquentes sur Clinique N.',
};

export default function PageFaq() {
  return <ContenuFaq />;
}
