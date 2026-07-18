import { useState, useMemo } from 'react';
import { ArrowLeft, Plus, Pencil, Trash2, Shuffle } from 'lucide-react';
import { useCompass } from '../context/CompassContext';
import { CategoryFilter } from '../components/CategoryFilter';
import { CosaPosibleRow } from '../components/CosaPosibleRow';
import { SorteoPanel } from '../components/SorteoPanel';
import { Modal } from '../components/Modal';
import { CosaPosibleForm } from '../components/CosaPosibleForm';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EtapaForm } from '../components/EtapaForm';
import { NotasSection } from '../components/NotasSection';
import { filtrarPorCategoria } from '../domain/sorteo';
import type { CosaPosible, CategoriaCosa } from '../domain/types';
import { CategoriaCosa as Cat } from '../domain/types';

type ModalCosa =
  | { tipo: 'crear' }
  | { tipo: 'editar'; cosa: CosaPosible }
  | { tipo: 'borrar'; cosa: CosaPosible }
  | null;

interface Props {
  etapaId: string;
  onVolver: () => void;
}

export function DetalleEtapa({ etapaId, onVolver }: Props) {
  const { etapas, crearCosa, editarCosa, borrarCosa, editarEtapa } = useCompass();
  const etapa = etapas.find((e) => e.id === etapaId);

  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaCosa | null>(null);
  const [sorteando, setSorteando] = useState(false);
  const [destacada, setDestacada] = useState<CosaPosible | null>(null);
  const [modalCosa, setModalCosa] = useState<ModalCosa>(null);
  const [editandoEtapa, setEditandoEtapa] = useState(false);

  const categoriesDisponibles = useMemo(
    () => (etapa ? [...new Set(etapa.cosasPosibles.map((c) => c.categoria))] : []),
    [etapa],
  );

  const cosasFiltradas = useMemo(
    () => filtrarPorCategoria(etapa?.cosasPosibles ?? [], categoriaActiva),
    [etapa, categoriaActiva],
  );

  const resumen = useMemo(() => {
    if (!etapa) return '';
    const sitios = etapa.cosasPosibles.filter((c) => c.categoria === Cat.Sitio).length;
    const comidas = etapa.cosasPosibles.filter((c) => c.categoria === Cat.Comida && c.sinGluten).length;
    const parts = [];
    if (sitios) parts.push(`${sitios} sitio${sitios > 1 ? 's' : ''}`);
    if (comidas) parts.push(`${comidas} plato${comidas > 1 ? 's' : ''} seguros`);
    return parts.join(' · ');
  }, [etapa]);

  if (!etapa) {
    return (
      <div className="detalle-etapa">
        <p className="lista-vacia">Etapa no encontrada.</p>
        <button className="btn-ghost" onClick={onVolver}>Volver a la lista</button>
      </div>
    );
  }

  return (
    <>
      <div className="detalle-etapa">
        <div className="detalle-topnav">
          <button className="btn-back" onClick={onVolver}>
            <ArrowLeft size={16} />
            Todas las etapas
          </button>
          <button
            className="btn-icon"
            onClick={() => setEditandoEtapa(true)}
            aria-label="Editar etapa"
          >
            <Pencil size={14} />
          </button>
        </div>

        <header className="etapa-header">
          <p className="eyebrow">ETAPA {etapa.numero}</p>
          <h1 className="etapa-nombre">{etapa.ciudad}</h1>
          <p className="etapa-sub">
            {etapa.pais}{resumen ? ` · ${resumen}` : ''}
          </p>
        </header>

        <CategoryFilter
          activa={categoriaActiva}
          disponibles={categoriesDisponibles}
          onChange={(cat) => { setCategoriaActiva(cat); setDestacada(null); }}
        />

        <div className="cosas-list">
          {cosasFiltradas.length === 0 && (
            <p className="lista-vacia lista-vacia--inline">
              {categoriaActiva
                ? `Nada en "${categoriaActiva}" todavía.`
                : 'Todavía no hay nada aquí.'}
            </p>
          )}
          {cosasFiltradas.map((cosa) => (
            <div key={cosa.id} className="cosa-row-wrap">
              <CosaPosibleRow cosa={cosa} destacada={destacada?.id === cosa.id} />
              <div className="cosa-actions">
                <button
                  className="btn-icon btn-icon--ghost"
                  onClick={() => setModalCosa({ tipo: 'editar', cosa })}
                  aria-label="Editar"
                >
                  <Pencil size={13} />
                </button>
                <button
                  className="btn-icon btn-icon--danger"
                  onClick={() => setModalCosa({ tipo: 'borrar', cosa })}
                  aria-label="Borrar"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="detalle-actions">
          <button
            className="btn-ghost btn-add-cosa"
            onClick={() => setModalCosa({ tipo: 'crear' })}
          >
            <Plus size={16} />
            Añadir cosa posible
          </button>
          <button
            className="btn-primary btn-sortear"
            onClick={() => { setDestacada(null); setSorteando(true); }}
            disabled={cosasFiltradas.length === 0}
          >
            <Shuffle size={18} />
            Sortear{categoriaActiva ? ` en ${categoriaActiva}` : ' algo de hoy'}
          </button>
        </div>

        <NotasSection etapaId={etapa.id} />
      </div>

      {modalCosa?.tipo === 'crear' && (
        <Modal titulo="Nueva cosa posible" onCerrar={() => setModalCosa(null)}>
          <CosaPosibleForm
            onGuardar={async (data) => {
              await crearCosa(etapa.id, data);
              setModalCosa(null);
            }}
            onCancelar={() => setModalCosa(null)}
          />
        </Modal>
      )}

      {modalCosa?.tipo === 'editar' && (
        <Modal titulo="Editar cosa posible" onCerrar={() => setModalCosa(null)}>
          <CosaPosibleForm
            inicial={modalCosa.cosa}
            onGuardar={async (data) => {
              await editarCosa(etapa.id, { ...data, id: modalCosa.cosa.id });
              setModalCosa(null);
            }}
            onCancelar={() => setModalCosa(null)}
          />
        </Modal>
      )}

      {modalCosa?.tipo === 'borrar' && (
        <ConfirmDialog
          mensaje={`¿Borrar "${modalCosa.cosa.nombre}"?`}
          onConfirmar={async () => {
            await borrarCosa(etapa.id, modalCosa.cosa.id);
            setDestacada(null);
            setModalCosa(null);
          }}
          onCancelar={() => setModalCosa(null)}
        />
      )}

      {editandoEtapa && (
        <Modal titulo={`Editar ${etapa.ciudad}`} onCerrar={() => setEditandoEtapa(false)}>
          <EtapaForm
            inicial={{ ciudad: etapa.ciudad, pais: etapa.pais, numero: etapa.numero }}
            onGuardar={async (data) => {
              await editarEtapa(etapa.id, data);
              setEditandoEtapa(false);
            }}
            onCancelar={() => setEditandoEtapa(false)}
          />
        </Modal>
      )}

      {sorteando && (
        <SorteoPanel
          cosas={cosasFiltradas}
          onResultado={(cosa) => setDestacada(cosa)}
          onCerrar={() => setSorteando(false)}
        />
      )}
    </>
  );
}
