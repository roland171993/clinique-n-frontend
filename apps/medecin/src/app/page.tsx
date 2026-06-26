import { redirect } from 'next/navigation';

/** Page racine — Redirige vers l'agenda du médecin */
export default function PageRacine() {
  redirect('/agenda');
}
