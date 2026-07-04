import { useState } from 'react';
import { Utensils, MapPin, User, Camera, Zap, ShieldCheck } from 'lucide-react';
import type { CosaPosible } from '../domain/types';
import { CategoriaCosa } from '../domain/types';

const BASE_URL = import.meta.env.VITE_API_URL ?? '';

const ICONOS: Record<CategoriaCosa, React.ReactNode> = {
  [CategoriaCosa.Comida]: <Utensils size={15} />,
  [CategoriaCosa.Sitio]: <MapPin size={15} />,
  [CategoriaCosa.Persona]: <User size={15} />,
  [CategoriaCosa.Foto]: <Camera size={15} />,
  [CategoriaCosa.Experiencia]: <Zap size={15} />,
};

interface ResultadoGluten {
  seguro: boolean;
  nivel: 'seguro' | 'dudoso' | 'peligroso';
  explicacion: string;
}

interface Props {
  cosa: CosaPosible;
  destacada: boolean;
}

export function CosaPosibleRow({ cosa, destacada }: Props) {
  const [evaluacion, setEvaluacion] = useState<ResultadoGluten | null>(null);
  const [evaluando, setEvaluando] = useState(false);
  const [errorEval, setErrorEval] = useState(false);

  async function evaluar() {
    setEvaluando(true);
    setErrorEval(false);
    try {
      const res = await fetch(`${BASE_URL}/api/evaluar-gluten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plato: cosa.nombre, descripcion: cosa.descripcion }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as ResultadoGluten;
      setEvaluacion(data);
    } catch {
      setErrorEval(true);
    } finally {
      setEvaluando(false);
    }
  }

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
        {evaluacion && (
          <div className={`gluten-resultado nivel-${evaluacion.nivel}`}>
            <span className="gluten-nivel-badge">{evaluacion.nivel}</span>
            <span className="gluten-explicacion">{evaluacion.explicacion}</span>
          </div>
        )}
        {errorEval && (
          <span className="gluten-error">No se pudo evaluar. Inténtalo de nuevo.</span>
        )}
      </div>
      {cosa.sinGluten && (
        <span className="cosa-badge badge-gf">sin gluten</span>
      )}
      {cosa.categoria === CategoriaCosa.Comida && !evaluacion && (
        <button
          className="btn-evaluar"
          onClick={evaluar}
          disabled={evaluando}
          title="Evaluar si es seguro para celíacos"
        >
          <ShieldCheck size={13} />
          {evaluando ? '…' : '¿Seguro?'}
        </button>
      )}
    </div>
  );
}
