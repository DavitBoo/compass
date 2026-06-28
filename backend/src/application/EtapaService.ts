import type { IEtapaRepository } from '../domain/IEtapaRepository';
import type { Etapa, CosaPosible } from '../domain/types';

export class EtapaService {
  constructor(private readonly repo: IEtapaRepository) {}

  getAll(): Promise<Etapa[]> {
    return this.repo.findAll();
  }

  create(data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa> {
    return this.repo.create(data);
  }

  update(id: string, data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa | null> {
    return this.repo.update(id, data);
  }

  delete(id: string): Promise<void> {
    return this.repo.delete(id);
  }

  addCosa(etapaId: string, data: Omit<CosaPosible, 'id'>): Promise<Etapa | null> {
    return this.repo.addCosa(etapaId, data);
  }

  updateCosa(etapaId: string, cosa: CosaPosible): Promise<Etapa | null> {
    return this.repo.updateCosa(etapaId, cosa);
  }

  deleteCosa(etapaId: string, cosaId: string): Promise<Etapa | null> {
    return this.repo.deleteCosa(etapaId, cosaId);
  }
}
