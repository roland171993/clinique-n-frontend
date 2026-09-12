import type { Metadata } from 'next';
import { ListeProduits } from '@/composants/produits/liste-produits';

export const metadata: Metadata = { title: 'Produits | Clinique N Admin' };

export default function PageProduits() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Produits</h1>
        <p className="text-muted-foreground">Gérez le catalogue de produits de la boutique</p>
      </div>
      <ListeProduits />
    </div>
  );
}
