import { useState } from 'react';
import type { Etapa } from '../domain/types';

type EtapaData = Omit<Etapa, 'id' | 'cosasPosibles'>;

interface Props {
  inicial?: EtapaData;
  numeroPorDefecto?: number;
  onGuardar: (data: EtapaData) => void;
  onCancelar: () => void;
}

export function EtapaForm({ inicial, numeroPorDefecto = 1, onGuardar, onCancelar }: Props) {
  const [ciudad, setCiudad] = useState(inicial?.ciudad ?? '');
  const [pais, setPais] = useState(inicial?.pais ?? '');
  const [numero, setNumero] = useState(inicial?.numero ?? numeroPorDefecto);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!ciudad.trim() || !pais.trim()) return;
    onGuardar({ ciudad: ciudad.trim(), pais: pais.trim(), numero });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label className="form-label">Número de etapa</label>
        <input
          className="form-input"
          type="number"
          min={1}
          value={numero}
          onChange={(e) => setNumero(Number(e.target.value))}
          required
        />
      </div>
      <div className="form-field">
        <label className="form-label">Ciudad</label>
        <input
          className="form-input"
          type="text"
          placeholder="ej. Samarcanda"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
          required
          autoFocus
        />
      </div>
      <div className="form-field">
        <label className="form-label">País</label>
        <input
          className="form-input"
          type="text"
          placeholder="ej. Uzbekistán"
          value={pais}
          onChange={(e) => setPais(e.target.value)}
          required
        />
      </div>
      <div className="form-actions">
        <button type="button" className="btn-ghost" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn-primary">
          {inicial ? 'Guardar cambios' : 'Crear etapa'}
        </button>
      </div>
    </form>
  );
}
