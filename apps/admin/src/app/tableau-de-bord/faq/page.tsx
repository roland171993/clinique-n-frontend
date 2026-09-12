import type { Metadata } from 'next';
import { ListeFaq } from '@/composants/faq/liste-faq';

export const metadata: Metadata = { title: 'FAQ | Clinique N Admin' };

export default function PageFaq() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Foire aux questions</h1>
        <p className="text-muted-foreground">Gérez les questions fréquentes affichées sur le site public</p>
      </div>
      <ListeFaq />
    </div>
  );
}
