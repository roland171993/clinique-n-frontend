// Carte clinique pour la liste de recherche — données réelles (ClinicSchema)
import Link from 'next/link';
import { MapPin, Phone, Globe, CheckCircle, XCircle } from 'lucide-react';

interface PropsCarte {
  id: number;
  nom: string;
  description?: string | null | undefined;
  adresse?: string | null | undefined;
  telephone?: string | null | undefined;
  siteWeb?: string | null | undefined;
  estActif: boolean;
  estMisEnAvant: boolean;
}

export function CarteClinique({
  id, nom, description, adresse, telephone, siteWeb, estActif, estMisEnAvant,
}: PropsCarte) {
  return (
    <div className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-40 bg-primary/10 flex items-center justify-center text-5xl relative">
        🏥
        {estMisEnAvant && (
          <span className="absolute top-3 right-3 text-xs font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
            Mise en avant
          </span>
        )}
      </div>
      <div className="p-5 space-y-3">
        <div>
          <h3 className="font-semibold">{nom}</h3>
          <span className={`inline-flex items-center gap-1 text-xs font-medium mt-1 ${estActif ? 'text-green-600' : 'text-muted-foreground'}`}>
            {estActif ? <><CheckCircle className="h-3.5 w-3.5" /> Ouverte</> : <><XCircle className="h-3.5 w-3.5" /> Fermée</>}
          </span>
        </div>
        {description && <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>}
        <div className="space-y-1.5 text-sm text-muted-foreground">
          {adresse && (
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0" /> {adresse}</p>
          )}
          {telephone && (
            <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 shrink-0" /> {telephone}</p>
          )}
          {siteWeb && (
            <p className="flex items-center gap-2"><Globe className="h-3.5 w-3.5 shrink-0" /> {siteWeb}</p>
          )}
        </div>
        <Link href={`/medecins?clinique_id=${id}`} className="block">
          <button className="w-full inline-flex h-9 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            Voir les médecins
          </button>
        </Link>
      </div>
    </div>
  );
}
