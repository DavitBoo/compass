import { Utensils, MapPin, User, Camera, Zap } from 'lucide-react';
import type { CosaPosible } from '../domain/types';
import { CategoriaCosa } from '../domain/types';

const ICONOS: Record<CategoriaCosa, React.ReactNode> = {
  [CategoriaCosa.Comida]: <Utensils size={15} />,
  [CategoriaCosa.Sitio]: <MapPin size={15} />,
  [CategoriaCosa.Persona]: <User size={15} />,
  [CategoriaCosa.Foto]: <Camera size={15} />,
  [CategoriaCosa.Experiencia]: <Zap size={15} />,
};

interface Props {
  cosa: CosaPosible;
  destacada: boolean;
}

export function CosaPosibleRow({ cosa, destacada }: Props) {
  return (
    <div className={`cosa-row ${destacada ? 'cosa-row--destacada' : ''}`}>
      <span className={`cosa-icon cat-${cosa.categoria}`}>
        {ICONOS[cosa.categoria]}
      </span>
      <div className="cosa-content">
        <span className="cosa-nombre">{cosa.nombre}</span>
        {cosa.descripcion && (
          <span className="cosa-desc">{cosa.descripcion}</span>
        )}
      </div>
      {cosa.sinGluten && (
        <span className="cosa-badge badge-gf">sin gluten</span>
      )}
    </div>
  );
}
