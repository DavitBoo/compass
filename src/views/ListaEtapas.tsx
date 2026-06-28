import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCompass } from '../context/CompassContext';
import { EtapaListItem } from '../components/EtapaListItem';
import { EtapaForm } from '../components/EtapaForm';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Modal } from '../components/Modal';
import type { Etapa } from '../domain/types';

type ModalActivo =
  | { tipo: 'crear' }
  | { tipo: 'editar'; etapa: Etapa }
  | { tipo: 'borrar'; etapa: Etapa }
  | null;

interface Props {
  onVerDetalle: (etapaId: string) => void;
}

export function ListaEtapas({ onVerDetalle }: Props) {
  const { etapas, cargando, crearEtapa, editarEtapa, borrarEtapa } = useCompass();
  const [modal, setModal] = useState<ModalActivo>(null);

  const proximoNumero =
    etapas.length === 0
      ? 1
      : Math.max(...etapas.map((e) => e.numero)) + 1;

  const etapasOrdenadas = [...etapas].sort((a, b) => a.numero - b.numero);

  return (
    <div className="lista-etapas">
      <div className="lista-header">
        <div>
          <p className="eyebrow">Ulan Bator → Serbia</p>
          <h1 className="lista-titulo">Mis etapas</h1>
        </div>
        <button
          className="btn-primary btn-sm"
          onClick={() => setModal({ tipo: 'crear' })}
        >
          <Plus size={16} />
          Nueva etapa
        </button>
      </div>

      {cargando ? (
        <p className="lista-vacia">Cargando etapas…</p>
      ) : etapasOrdenadas.length === 0 ? (
        <p className="lista-vacia">Todavía no hay etapas. Crea la primera.</p>
      ) : (
        <div className="etapas-grid">
          {etapasOrdenadas.map((etapa) => (
            <EtapaListItem
              key={etapa.id}
              etapa={etapa}
              onVer={() => onVerDetalle(etapa.id)}
              onEditar={() => setModal({ tipo: 'editar', etapa })}
              onBorrar={() => setModal({ tipo: 'borrar', etapa })}
            />
          ))}
        </div>
      )}

      {modal?.tipo === 'crear' && (
        <Modal titulo="Nueva etapa" onCerrar={() => setModal(null)}>
          <EtapaForm
            numeroPorDefecto={proximoNumero}
            onGuardar={async (data) => {
              await crearEtapa(data);
              setModal(null);
            }}
            onCancelar={() => setModal(null)}
          />
        </Modal>
      )}

      {modal?.tipo === 'editar' && (
        <Modal titulo={`Editar ${modal.etapa.ciudad}`} onCerrar={() => setModal(null)}>
          <EtapaForm
            inicial={{ ciudad: modal.etapa.ciudad, pais: modal.etapa.pais, numero: modal.etapa.numero }}
            onGuardar={async (data) => {
              await editarEtapa(modal.etapa.id, data);
              setModal(null);
            }}
            onCancelar={() => setModal(null)}
          />
        </Modal>
      )}

      {modal?.tipo === 'borrar' && (
        <ConfirmDialog
          mensaje={`¿Borrar la etapa "${modal.etapa.ciudad}"? Se borrarán también todas sus cosas posibles.`}
          onConfirmar={async () => {
            await borrarEtapa(modal.etapa.id);
            setModal(null);
          }}
          onCancelar={() => setModal(null)}
        />
      )}
    </div>
  );
}
