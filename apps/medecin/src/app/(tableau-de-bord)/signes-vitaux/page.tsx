import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Signes Vitaux | Clinique N Médecin' };

export default function PageSignesVitaux() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Signes Vitaux</h1>
        <p className="text-muted-foreground">
          Historique et suivi des mesures physiologiques de vos patients
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { mesure: 'Tension artérielle', unite: 'mmHg', icone: '❤️' },
          { mesure: 'Glycémie', unite: 'mg/dL', icone: '🩸' },
          { mesure: 'Saturation O₂', unite: '%', icone: '🫁' },
          { mesure: 'IMC', unite: 'kg/m²', icone: '⚖️' },
        ].map((v) => (
          <div key={v.mesure} className="rounded-xl border bg-card p-4">
            <div className="text-2xl mb-2">{v.icone}</div>
            <p className="text-sm font-medium">{v.mesure}</p>
            <p className="text-xs text-muted-foreground">{v.unite}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        📊 Graphiques d&apos;évolution des signes vitaux par patient (Sprint 3)<br />
        <span className="text-xs mt-1 block">
          Poids · Tension · FC · Température · Glycémie · SpO₂ · Taille · IMC
        </span>
      </div>
    </div>
  );
}
