import { redirect } from 'next/navigation';

/** Page racine — Redirige vers le tableau de bord */
export default function PageRacine() {
  redirect('/tableau-de-bord');
}
