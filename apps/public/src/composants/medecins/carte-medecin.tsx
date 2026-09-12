// Carte médecin pour la liste de recherche — données réelles (DoctorSchema, pas de nom/photo côté API)
import Link from 'next/link';
import { Star, CheckCircle, Clock, Award } from 'lucide-react';

interface PropsCarte {
  id: number;
  idUtilisateur: number;
  specialite?: string | null | undefined;
  qualification?: string | null | undefined;
  anneesExperience: number;
  honorairesConsultation: string;
  noteMoyenne?: number | null | undefined;
  estDisponible: boolean;
}

export function CarteMedecin({
  id, idUtilisateur, specialite, qualification, anneesExperience,
  honorairesConsultation, noteMoyenne, estDisponible,
}: PropsCarte) {
  return (
    <Link href={`/reservation?medecin=${id}`} className="block rounded-2xl border bg-card p-5 hover:shadow-lg transition-all hover:border-primary/30 group">
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl shrink-0 group-hover:bg-primary/20 transition-colors">
          👨‍⚕️
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold group-hover:text-primary transition-colors">
            Médecin #{idUtilisateur}
          </h3>
          <p className="text-sm text-primary font-medium">{specialite ?? 'Spécialité non renseignée'}</p>
          <div className="flex items-center gap-1 mt-1">
            {typeof noteMoyenne === 'number' ? (
              <>
                <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-semibold">{noteMoyenne.toFixed(1)}</span>
              </>
            ) : (
              <span className="text-xs text-muted-foreground">Pas encore noté</span>
            )}
          </div>
          {qualification && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <Award className="h-3 w-3" /> {qualification} · {anneesExperience} an(s) d&apos;expérience
            </p>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between pt-3 border-t">
        <span className={`text-xs font-medium flex items-center gap-1 ${estDisponible ? 'text-green-600' : 'text-muted-foreground'}`}>
          {estDisponible ? (
            <><CheckCircle className="h-3.5 w-3.5" /> Disponible</>
          ) : (
            <><Clock className="h-3.5 w-3.5" /> Indisponible</>
          )}
        </span>
        <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
          {Number(honorairesConsultation).toLocaleString('fr-FR')} FCFA — Réserver →
        </span>
      </div>
    </Link>
  );
}
