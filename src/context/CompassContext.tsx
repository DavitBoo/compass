import { createContext, useContext, useReducer } from 'react';
import type { ReactNode, Dispatch } from 'react';
import { compassReducer } from '../domain/reducer';
import type { CompassState, CompassAction } from '../domain/reducer';
import { etapasMock } from '../data/mocks';

interface CtxValue {
  state: CompassState;
  dispatch: Dispatch<CompassAction>;
}

const CompassContext = createContext<CtxValue | null>(null);

export function CompassProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(compassReducer, { etapas: etapasMock });
  return (
    <CompassContext.Provider value={{ state, dispatch }}>
      {children}
    </CompassContext.Provider>
  );
}

export function useCompass(): CtxValue {
  const ctx = useContext(CompassContext);
  if (!ctx) throw new Error('useCompass fuera de CompassProvider');
  return ctx;
}
