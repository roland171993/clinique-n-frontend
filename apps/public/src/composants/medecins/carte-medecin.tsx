// Carte médecin pour la liste de recherche
import Link from 'next/link';
import { Star, MapPin, Clock, CheckCircle } from 'lucide-react';

interface PropsCarte {
  id: number;
  nom: string;
  prenom: string;
  specialite: string;
  photoProfil?: string;
  noteMoyenne: number;
  nombreAvis: number;
  ville?: string;
  disponibleAujourdhui?: boolean;
  services?: Array<{ id: number; nom: string }>;
}

export function CarteMedecin({
  id, nom, prenom, specialite, noteMoyenne, nombreAvis, ville, disponibleAujourdhui = false, services,
}: PropsCarte) {
  return (
    <Link href={`/medecins/${id}`} className="block rounded-2xl border bg-card p-5 hover:shadow-lg transition-all hover:border-primary/30 group">
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl shrink-0 group-hover:bg-primary/20 transition-colors">
          👨‍⚕️
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold group-hover:text-primary transition-colors">
            Dr. {prenom} {nom}
          </h3>
          <p className="text-sm text-primary font-medium">{specialite}</p>
          <div className="flex items-center gap-1 mt-1">
            <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-semibold">{noteMoyenne.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">({nombreAvis} avis)</span>
          </div>
          {ville && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {ville}
            </p>
          )}
          {services && services.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {services.slice(0, 2).map((s) => (
                <span key={s.id} className="text-xs bg-secondary px-2 py-0.5 rounded-full">{s.nom}</span>
              ))}
              {services.length > 2 && (
                <span className="text-xs text-muted-foreground">+{services.length - 2}</span>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between pt-3 border-t">
        <span className={`text-xs font-medium flex items-center gap-1 ${disponibleAujourdhui ? 'text-green-600' : 'text-muted-foreground'}`}>
          {disponibleAujourdhui ? (
            <><CheckCircle className="h-3.5 w-3.5" /> Disponible aujourd&apos;hui</>
          ) : (
            <><Clock className="h-3.5 w-3.5" /> Voir les disponibilités</>
          )}
        </span>
        <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
          Réserver →
        </span>
      </div>
    </Link>
  );
}
