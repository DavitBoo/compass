import { Trash2 } from 'lucide-react';
import { Modal } from './Modal';

interface Props {
  mensaje: string;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export function ConfirmDialog({ mensaje, onConfirmar, onCancelar }: Props) {
  return (
    <Modal titulo="Confirmar borrado" onCerrar={onCancelar} ancho="sm">
      <p className="confirm-mensaje">{mensaje}</p>
      <div className="form-actions">
        <button className="btn-ghost" onClick={onCancelar}>Cancelar</button>
        <button className="btn-danger" onClick={onConfirmar}>
          <Trash2 size={16} />
          Borrar
        </button>
      </div>
    </Modal>
  );
}
