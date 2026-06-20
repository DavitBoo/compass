import { Pencil, Trash2, ChevronRight } from 'lucide-react';
import type { Etapa } from '../domain/types';

interface Props {
  etapa: Etapa;
  onVer: () => void;
  onEditar: () => void;
  onBorrar: () => void;
}

export function EtapaListItem({ etapa, onVer, onEditar, onBorrar }: Props) {
  const n = etapa.cosasPosibles.length;

  return (
    <div className="etapa-item">
      <button className="etapa-item-body" onClick={onVer}>
        <div className="etapa-item-info">
          <span className="etapa-item-num">ETAPA {etapa.numero}</span>
          <span className="etapa-item-ciudad">{etapa.ciudad}</span>
          <span className="etapa-item-meta">
            {etapa.pais} · {n} {n === 1 ? 'cosa' : 'cosas'}
          </span>
        </div>
        <ChevronRight size={18} className="etapa-item-arrow" />
      </button>
      <div className="etapa-item-actions">
        <button
          className="btn-icon"
          onClick={onEditar}
          aria-label={`Editar ${etapa.ciudad}`}
        >
          <Pencil size={14} />
        </button>
        <button
          className="btn-icon btn-icon--danger"
          onClick={onBorrar}
          aria-label={`Borrar ${etapa.ciudad}`}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
