import type { Etapa, CosaPosible } from './types';

export interface IEtapaRepository {
  findAll(): Promise<Etapa[]>;
  findById(id: string): Promise<Etapa | null>;
  create(data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa>;
  update(id: string, data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa | null>;
  delete(id: string): Promise<void>;

  addCosa(etapaId: string, data: Omit<CosaPosible, 'id'>): Promise<Etapa | null>;
  updateCosa(etapaId: string, cosa: CosaPosible): Promise<Etapa | null>;
  deleteCosa(etapaId: string, cosaId: string): Promise<Etapa | null>;
}
