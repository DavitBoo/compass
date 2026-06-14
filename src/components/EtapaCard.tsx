import { useState, useMemo } from 'react';
import { Shuffle } from 'lucide-react';
import type { Etapa, CosaPosible } from '../domain/types';
import { CategoriaCosa } from '../domain/types';
import { filtrarPorCategoria } from '../domain/sorteo';
import { CategoryFilter } from './CategoryFilter';
import { CosaPosibleRow } from './CosaPosibleRow';
import { SorteoPanel } from './SorteoPanel';

interface Props {
  etapa: Etapa;
}

export function EtapaCard({ etapa }: Props) {
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaCosa | null>(null);
  const [sorteando, setSorteando] = useState(false);
  const [destacada, setDestacada] = useState<CosaPosible | null>(null);

  const categoriesDisponibles = useMemo(
    () => [...new Set(etapa.cosasPosibles.map((c) => c.categoria))],
    [etapa],
  );

  const cosasFiltradas = useMemo(
    () => filtrarPorCategoria(etapa.cosasPosibles, categoriaActiva),
    [etapa, categoriaActiva],
  );

  const resumen = useMemo(() => {
    const sitios = etapa.cosasPosibles.filter((c) => c.categoria === CategoriaCosa.Sitio).length;
    const comidas = etapa.cosasPosibles.filter((c) => c.categoria === CategoriaCosa.Comida && c.sinGluten).length;
    const parts = [];
    if (sitios) parts.push(`${sitios} sitio${sitios > 1 ? 's' : ''}`);
    if (comidas) parts.push(`${comidas} plato${comidas > 1 ? 's' : ''} seguros`);
    return parts.join(' · ');
  }, [etapa]);

  function handleResultado(cosa: CosaPosible) {
    setDestacada(cosa);
  }

  function handleCerrarSorteo() {
    setSorteando(false);
  }

  return (
    <>
      <div className="etapa-card">
        <header className="etapa-header">
          <p className="eyebrow">ETAPA {etapa.numero}</p>
          <h1 className="etapa-nombre">{etapa.ciudad}</h1>
          <p className="etapa-sub">
            {etapa.pais}
            {resumen ? ` · ${resumen}` : ''}
          </p>
        </header>

        <CategoryFilter
          activa={categoriaActiva}
          disponibles={categoriesDisponibles}
          onChange={(cat) => {
            setCategoriaActiva(cat);
            setDestacada(null);
          }}
        />

        <div className="cosas-list">
          {cosasFiltradas.map((cosa) => (
            <CosaPosibleRow
              key={cosa.id}
              cosa={cosa}
              destacada={destacada?.id === cosa.id}
            />
          ))}
        </div>

        <button
          className="btn-primary btn-sortear"
          onClick={() => {
            setDestacada(null);
            setSorteando(true);
          }}
          disabled={cosasFiltradas.length === 0}
        >
          <Shuffle size={18} />
          Sortear
          {categoriaActiva ? ` en ${categoriaActiva}` : ' algo de hoy'}
        </button>
      </div>

      {sorteando && (
        <SorteoPanel
          cosas={cosasFiltradas}
          onResultado={handleResultado}
          onCerrar={handleCerrarSorteo}
        />
      )}
    </>
  );
}
