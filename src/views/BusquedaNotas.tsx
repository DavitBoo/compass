import { useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { useCompass } from '../context/CompassContext';
import type { NotaConScore } from '../domain/types';

const BASE_URL = import.meta.env.VITE_API_URL ?? '';

interface Props {
  onVolver: () => void;
  onVerEtapa: (etapaId: string) => void;
}

export function BusquedaNotas({ onVolver, onVerEtapa }: Props) {
  const { etapas } = useCompass();
  const [query, setQuery] = useState('');
  const [resultados, setResultados] = useState<NotaConScore[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [error, setError] = useState(false);
  const [buscoAlgunaVez, setBuscoAlgunaVez] = useState(false);

  async function buscar() {
    if (!query.trim()) return;
    setBuscando(true);
    setError(false);
    try {
      const res = await fetch(`${BASE_URL}/api/notas/buscar?q=${encodeURIComponent(query.trim())}`);
      if (!res.ok) throw new Error();
      setResultados((await res.json()) as NotaConScore[]);
    } catch {
      setError(true);
    } finally {
      setBuscando(false);
      setBuscoAlgunaVez(true);
    }
  }

  function nombreEtapa(etapaId: string) {
    const etapa = etapas.find((e) => e.id === etapaId);
    return etapa ? `${etapa.ciudad}, ${etapa.pais}` : 'Etapa';
  }

  return (
    <div className="detalle-etapa busqueda-notas">
      <div className="detalle-topnav">
        <button className="btn-back" onClick={onVolver}>
          <ArrowLeft size={16} />
          Todas las etapas
        </button>
      </div>

      <header className="etapa-header">
        <p className="eyebrow">MEMORIA</p>
        <h1 className="etapa-nombre">¿Qué apunté sobre…?</h1>
        <p className="etapa-sub">Busca en todas tus notas de viaje por significado, no solo por palabra exacta.</p>
      </header>

      <div className="notas-form">
        <input
          className="form-input"
          placeholder="ej. dónde comí algo seguro sin gluten"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') buscar(); }}
        />
        <button className="btn-primary" onClick={buscar} disabled={buscando || !query.trim()}>
          <Search size={16} />
          {buscando ? 'Buscando…' : 'Buscar'}
        </button>
      </div>

      {error && <p className="gluten-error">No se pudo realizar la búsqueda.</p>}

      {buscoAlgunaVez && !buscando && !error && resultados.length === 0 && (
        <p className="lista-vacia lista-vacia--inline">Nada por aquí todavía.</p>
      )}

      <ul className="notas-list">
        {resultados.map((nota) => (
          <li key={nota.id} className="nota-item nota-item--resultado">
            <p className="nota-texto">{nota.texto}</p>
            <div className="nota-resultado-meta">
              <button className="nota-etapa-link" onClick={() => onVerEtapa(nota.etapaId)}>
                {nombreEtapa(nota.etapaId)}
              </button>
              <span className="nota-score">{Math.round(nota.score * 100)}% afín</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
