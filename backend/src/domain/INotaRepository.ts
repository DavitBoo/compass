import type { Nota, NotaConScore } from './types';

export interface INotaRepository {
  crear(etapaId: string, texto: string, embedding: number[]): Promise<Nota>;
  buscarPorEtapa(etapaId: string): Promise<Nota[]>;
  buscarSimilares(embedding: number[], limite: number): Promise<NotaConScore[]>;
}
