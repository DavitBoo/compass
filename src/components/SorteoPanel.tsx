import { useEffect, useState } from 'react';
import { Shuffle, X } from 'lucide-react';
import type { CosaPosible } from '../domain/types';
import { elegirAlAzar } from '../domain/sorteo';

interface Props {
  cosas: CosaPosible[];
  onResultado: (cosa: CosaPosible) => void;
  onCerrar: () => void;
}

type Fase = 'girar' | 'revelar';

const TICKS_TOTALES = 22;

export function SorteoPanel({ cosas, onResultado, onCerrar }: Props) {
  const [fase, setFase] = useState<Fase>('girar');
  const [idx, setIdx] = useState(0);
  const [elegida, setElegida] = useState<CosaPosible | null>(null);

  useEffect(() => {
    const resultado = elegirAlAzar(cosas)!;
    let tick = 0;

    function siguienteTick() {
      tick++;
      setIdx((i) => (i + 1) % cosas.length);

      if (tick >= TICKS_TOTALES) {
        setIdx(cosas.indexOf(resultado));
        setElegida(resultado);
        setFase('revelar');
        onResultado(resultado);
        return;
      }

      // arranca rápido (40ms) y desacelera hasta 280ms
      const progreso = tick / TICKS_TOTALES;
      const delay = 40 + progreso * progreso * 280;
      setTimeout(siguienteTick, delay);
    }

    setTimeout(siguienteTick, 40);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cosaVisible = fase === 'revelar' && elegida ? elegida : cosas[idx];

  return (
    <div className="sorteo-overlay" onClick={fase === 'revelar' ? onCerrar : undefined}>
      <div className="sorteo-panel" onClick={(e) => e.stopPropagation()}>
        <button className="sorteo-close" onClick={onCerrar} aria-label="Cerrar">
          <X size={18} />
        </button>

        <div className={`sorteo-display ${fase === 'girar' ? 'sorteo-display--girando' : 'sorteo-display--fijo'}`}>
          <div className="sorteo-icono">
            <Shuffle size={22} />
          </div>
          <p className="sorteo-label">
            {fase === 'girar' ? 'Decidiendo…' : 'Hoy toca'}
          </p>
          <p className="sorteo-nombre">{cosaVisible?.nombre}</p>
          {fase === 'revelar' && cosaVisible?.descripcion && (
            <p className="sorteo-desc">{cosaVisible.descripcion}</p>
          )}
        </div>

        {fase === 'revelar' && (
          <button className="btn-primary sorteo-btn-ok" onClick={onCerrar}>
            Perfecto
          </button>
        )}
      </div>
    </div>
  );
}
