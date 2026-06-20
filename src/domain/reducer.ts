import type { Etapa, CosaPosible } from './types';

export interface CompassState {
  etapas: Etapa[];
}

export type CompassAction =
  | { tipo: 'CREAR_ETAPA';  payload: Omit<Etapa, 'id' | 'cosasPosibles'> }
  | { tipo: 'EDITAR_ETAPA'; payload: Omit<Etapa, 'cosasPosibles'> }
  | { tipo: 'BORRAR_ETAPA'; etapaId: string }
  | { tipo: 'CREAR_COSA';   etapaId: string; payload: Omit<CosaPosible, 'id'> }
  | { tipo: 'EDITAR_COSA';  etapaId: string; payload: CosaPosible }
  | { tipo: 'BORRAR_COSA';  etapaId: string; cosaId: string };

let _nextId = 100;
function nuevoId(): string {
  return `g${_nextId++}`;
}

export function compassReducer(
  state: CompassState,
  action: CompassAction,
): CompassState {
  switch (action.tipo) {
    case 'CREAR_ETAPA':
      return {
        ...state,
        etapas: [
          ...state.etapas,
          { ...action.payload, id: nuevoId(), cosasPosibles: [] },
        ],
      };

    case 'EDITAR_ETAPA':
      return {
        ...state,
        etapas: state.etapas.map((e) =>
          e.id === action.payload.id
            ? { ...e, ciudad: action.payload.ciudad, pais: action.payload.pais, numero: action.payload.numero }
            : e,
        ),
      };

    case 'BORRAR_ETAPA':
      return {
        ...state,
        etapas: state.etapas.filter((e) => e.id !== action.etapaId),
      };

    case 'CREAR_COSA':
      return {
        ...state,
        etapas: state.etapas.map((e) =>
          e.id === action.etapaId
            ? { ...e, cosasPosibles: [...e.cosasPosibles, { ...action.payload, id: nuevoId() }] }
            : e,
        ),
      };

    case 'EDITAR_COSA':
      return {
        ...state,
        etapas: state.etapas.map((e) =>
          e.id === action.etapaId
            ? {
                ...e,
                cosasPosibles: e.cosasPosibles.map((c) =>
                  c.id === action.payload.id ? action.payload : c,
                ),
              }
            : e,
        ),
      };

    case 'BORRAR_COSA':
      return {
        ...state,
        etapas: state.etapas.map((e) =>
          e.id === action.etapaId
            ? { ...e, cosasPosibles: e.cosasPosibles.filter((c) => c.id !== action.cosaId) }
            : e,
        ),
      };

    default:
      return state;
  }
}
