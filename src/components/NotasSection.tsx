import { useState, useEffect } from 'react';
import { NotebookPen } from 'lucide-react';
import type { Nota } from '../domain/types';

const BASE_URL = import.meta.env.VITE_API_URL ?? '';

interface Props {
  etapaId: string;
}

export function NotasSection({ etapaId }: Props) {
  const [notas, setNotas] = useState<Nota[]>([]);
  const [texto, setTexto] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(false);

  async function cargarNotas() {
    try {
      const res = await fetch(`${BASE_URL}/api/etapas/${etapaId}/notas`);
      if (!res.ok) throw new Error();
      setNotas((await res.json()) as Nota[]);
    } catch {
      setError(true);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    setCargando(true);
    setError(false);
    cargarNotas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapaId]);

  async function guardarNota() {
    if (!texto.trim()) return;
    setGuardando(true);
    setError(false);
    try {
      const res = await fetch(`${BASE_URL}/api/etapas/${etapaId}/notas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: texto.trim() }),
      });
      if (!res.ok) throw new Error();
      setTexto('');
      await cargarNotas();
    } catch {
      setError(true);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="notas-section">
      <h2 className="notas-titulo">
        <NotebookPen size={16} />
        Notas de esta etapa
      </h2>

      <div className="notas-form">
        <textarea
          className="form-input notas-textarea"
          placeholder="Apunta algo que te ha pasado hoy…"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          rows={2}
        />
        <button
          className="btn-ghost notas-guardar"
          onClick={guardarNota}
          disabled={guardando || !texto.trim()}
        >
          {guardando ? 'Guardando…' : 'Guardar nota'}
        </button>
      </div>

      {error && <p className="gluten-error">No se pudieron cargar o guardar las notas.</p>}

      {!cargando && notas.length === 0 && !error && (
        <p className="lista-vacia lista-vacia--inline">Todavía no hay notas aquí.</p>
      )}

      <ul className="notas-list">
        {notas.map((nota) => (
          <li key={nota.id} className="nota-item">
            <p className="nota-texto">{nota.texto}</p>
            <span className="nota-fecha">
              {new Date(nota.creadaEn).toLocaleDateString('es', { day: 'numeric', month: 'short' })}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
