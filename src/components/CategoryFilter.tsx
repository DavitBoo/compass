import type { CategoriaCosa } from '../domain/types';

const LABELS: Record<string, string> = {
  comida: 'Comida',
  sitio: 'Sitios',
  persona: 'Personas',
  foto: 'Fotos',
  experiencia: 'Experiencias',
};

interface Props {
  activa: CategoriaCosa | null;
  disponibles: CategoriaCosa[];
  onChange: (cat: CategoriaCosa | null) => void;
}

export function CategoryFilter({ activa, disponibles, onChange }: Props) {
  return (
    <div className="category-filter">
      <button
        className={`cat-chip ${activa === null ? 'cat-chip--active' : ''}`}
        onClick={() => onChange(null)}
      >
        Todas
      </button>
      {disponibles.map((cat) => (
        <button
          key={cat}
          className={`cat-chip ${activa === cat ? 'cat-chip--active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {LABELS[cat] ?? cat}
        </button>
      ))}
    </div>
  );
}
