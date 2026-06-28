import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Etapa, CosaPosible } from '../domain/types';

interface CtxValue {
  etapas: Etapa[];
  cargando: boolean;
  error: string | null;
  crearEtapa:  (data: Omit<Etapa, 'id' | 'cosasPosibles'>) => Promise<void>;
  editarEtapa: (id: string, data: Omit<Etapa, 'id' | 'cosasPosibles'>) => Promise<void>;
  borrarEtapa: (id: string) => Promise<void>;
  crearCosa:   (etapaId: string, data: Omit<CosaPosible, 'id'>) => Promise<void>;
  editarCosa:  (etapaId: string, cosa: CosaPosible) => Promise<void>;
  borrarCosa:  (etapaId: string, cosaId: string) => Promise<void>;
}

const CompassContext = createContext<CtxValue | null>(null);

const BASE_URL = import.meta.env.VITE_API_URL ?? '';

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(BASE_URL + url, options);
  if (!res.ok) throw new Error(`Error ${res.status} en ${url}`);
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

const JSON_HEADERS = { 'Content-Type': 'application/json' };

export function CompassProvider({ children }: { children: ReactNode }) {
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function cargarEtapas() {
    const data = await apiFetch<Etapa[]>('/api/etapas');
    setEtapas(data);
  }

  useEffect(() => {
    setCargando(true);
    cargarEtapas()
      .catch(() => setError('No se pudo conectar con el servidor'))
      .finally(() => setCargando(false));
  }, []);

  async function crearEtapa(data: Omit<Etapa, 'id' | 'cosasPosibles'>) {
    await apiFetch('/api/etapas', { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(data) });
    await cargarEtapas();
  }

  async function editarEtapa(id: string, data: Omit<Etapa, 'id' | 'cosasPosibles'>) {
    await apiFetch(`/api/etapas/${id}`, { method: 'PUT', headers: JSON_HEADERS, body: JSON.stringify(data) });
    await cargarEtapas();
  }

  async function borrarEtapa(id: string) {
    await apiFetch(`/api/etapas/${id}`, { method: 'DELETE' });
    await cargarEtapas();
  }

  async function crearCosa(etapaId: string, data: Omit<CosaPosible, 'id'>) {
    await apiFetch(`/api/etapas/${etapaId}/cosas`, { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(data) });
    await cargarEtapas();
  }

  async function editarCosa(etapaId: string, cosa: CosaPosible) {
    await apiFetch(`/api/etapas/${etapaId}/cosas/${cosa.id}`, { method: 'PUT', headers: JSON_HEADERS, body: JSON.stringify(cosa) });
    await cargarEtapas();
  }

  async function borrarCosa(etapaId: string, cosaId: string) {
    await apiFetch(`/api/etapas/${etapaId}/cosas/${cosaId}`, { method: 'DELETE' });
    await cargarEtapas();
  }

  return (
    <CompassContext.Provider value={{ etapas, cargando, error, crearEtapa, editarEtapa, borrarEtapa, crearCosa, editarCosa, borrarCosa }}>
      {children}
    </CompassContext.Provider>
  );
}

export function useCompass(): CtxValue {
  const ctx = useContext(CompassContext);
  if (!ctx) throw new Error('useCompass fuera de CompassProvider');
  return ctx;
}
