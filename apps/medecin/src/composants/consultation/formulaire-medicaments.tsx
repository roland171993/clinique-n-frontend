'use client';
// Gestion de la liste de médicaments d'une ordonnance
import { useState } from 'react';
import { Bouton, ChampSaisie } from '@clinique-n/ui';
import { Plus, Trash2 } from 'lucide-react';

interface LigneMedicamentLocal {
  nom_medicament: string;
  dosage: string;
  frequence: string;
  duree: string;
  instructions?: string;
}

export function FormulaireMedicaments() {
  const [medicaments, setMedicaments] = useState<LigneMedicamentLocal[]>([]);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [nouveau, setNouveau] = useState<Partial<LigneMedicamentLocal>>({});

  const ajouterMedicament = () => {
    if (!nouveau.nom_medicament || !nouveau.dosage || !nouveau.frequence || !nouveau.duree) return;
    setMedicaments((prev) => [...prev, nouveau as LigneMedicamentLocal]);
    setNouveau({});
    setAfficherFormulaire(false);
  };

  const supprimerMedicament = (index: number) => {
    setMedicaments((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">Ordonnance — Médicaments</label>
        <Bouton
          taille="petit"
          variante="contour"
          type="button"
          onClick={() => setAfficherFormulaire(!afficherFormulaire)}
        >
          <Plus className="h-3.5 w-3.5" /> Ajouter
        </Bouton>
      </div>

      {medicaments.length > 0 && (
        <div className="space-y-2 rounded-lg border p-3">
          {medicaments.map((med, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div>
                <span className="font-medium">{med.nom_medicament}</span>
                <span className="text-muted-foreground ml-2">
                  {med.dosage} · {med.frequence} · {med.duree}
                </span>
              </div>
              <Bouton
                variante="fantome"
                taille="icone"
                type="button"
                onClick={() => supprimerMedicament(index)}
              >
                <Trash2 className="h-3.5 w-3.5 text-destructive" />
              </Bouton>
            </div>
          ))}
        </div>
      )}

      {afficherFormulaire && (
        <div className="rounded-lg border p-4 space-y-3 bg-muted/30">
          <div className="grid grid-cols-2 gap-3">
            <ChampSaisie
              etiquette="Médicament"
              placeholder="Ex: Paracétamol"
              value={nouveau.nom_medicament ?? ''}
              onChange={(e) => setNouveau((p) => ({ ...p, nom_medicament: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Dosage"
              placeholder="Ex: 500mg"
              value={nouveau.dosage ?? ''}
              onChange={(e) => setNouveau((p) => ({ ...p, dosage: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Fréquence"
              placeholder="Ex: 3x/jour"
              value={nouveau.frequence ?? ''}
              onChange={(e) => setNouveau((p) => ({ ...p, frequence: e.target.value }))}
            />
            <ChampSaisie
              etiquette="Durée"
              placeholder="Ex: 5 jours"
              value={nouveau.duree ?? ''}
              onChange={(e) => setNouveau((p) => ({ ...p, duree: e.target.value }))}
            />
          </div>
          <Bouton taille="petit" type="button" onClick={ajouterMedicament} className="w-full">
            Ajouter le médicament
          </Bouton>
        </div>
      )}
    </div>
  );
}
