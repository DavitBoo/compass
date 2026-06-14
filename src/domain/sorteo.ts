import type { CosaPosible, CategoriaCosa } from './types';

export function filtrarPorCategoria(
  cosas: CosaPosible[],
  categoria: CategoriaCosa | null,
): CosaPosible[] {
  if (!categoria) return cosas;
  return cosas.filter((c) => c.categoria === categoria);
}

export function elegirAlAzar(cosas: CosaPosible[]): CosaPosible | null {
  if (cosas.length === 0) return null;
  return cosas[Math.floor(Math.random() * cosas.length)];
}
