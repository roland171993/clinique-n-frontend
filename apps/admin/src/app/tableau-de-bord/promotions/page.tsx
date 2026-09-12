import type { Metadata } from 'next';
import { ListePromotions } from '@/composants/promotions/liste-promotions';

export const metadata: Metadata = { title: 'Promotions | Clinique N Admin' };

export default function PagePromotions() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Promotions</h1>
        <p className="text-muted-foreground">Gérez les codes promo et remises</p>
      </div>
      <ListePromotions />
    </div>
  );
}
