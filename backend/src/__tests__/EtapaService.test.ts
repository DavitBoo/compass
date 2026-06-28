import { describe, it, expect, beforeEach } from 'vitest';
import { EtapaService } from '../application/EtapaService';
import type { IEtapaRepository } from '../domain/IEtapaRepository';
import type { Etapa, CosaPosible } from '../domain/types';

// Repositorio en memoria: implementa el puerto sin tocar MongoDB
class InMemoryEtapaRepository implements IEtapaRepository {
  private etapas: Etapa[] = [];
  private nextId = 1;

  async findAll(): Promise<Etapa[]> {
    return structuredClone(this.etapas);
  }

  async findById(id: string): Promise<Etapa | null> {
    return structuredClone(this.etapas.find((e) => e.id === id) ?? null);
  }

  async create(data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa> {
    const etapa: Etapa = { ...data, id: String(this.nextId++), cosasPosibles: [] };
    this.etapas.push(etapa);
    return structuredClone(etapa);
  }

  async update(id: string, data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa | null> {
    const idx = this.etapas.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    this.etapas[idx] = { ...this.etapas[idx], ...data };
    return structuredClone(this.etapas[idx]);
  }

  async delete(id: string): Promise<void> {
    this.etapas = this.etapas.filter((e) => e.id !== id);
  }

  async addCosa(etapaId: string, data: Omit<CosaPosible, 'id'>): Promise<Etapa | null> {
    const etapa = this.etapas.find((e) => e.id === etapaId);
    if (!etapa) return null;
    const cosa: CosaPosible = { ...data, id: String(this.nextId++) };
    etapa.cosasPosibles.push(cosa);
    return structuredClone(etapa);
  }

  async updateCosa(etapaId: string, cosa: CosaPosible): Promise<Etapa | null> {
    const etapa = this.etapas.find((e) => e.id === etapaId);
    if (!etapa) return null;
    const idx = etapa.cosasPosibles.findIndex((c) => c.id === cosa.id);
    if (idx === -1) return null;
    etapa.cosasPosibles[idx] = cosa;
    return structuredClone(etapa);
  }

  async deleteCosa(etapaId: string, cosaId: string): Promise<Etapa | null> {
    const etapa = this.etapas.find((e) => e.id === etapaId);
    if (!etapa) return null;
    etapa.cosasPosibles = etapa.cosasPosibles.filter((c) => c.id !== cosaId);
    return structuredClone(etapa);
  }
}

// Tests
describe('EtapaService', () => {
  let service: EtapaService;

  beforeEach(() => {
    service = new EtapaService(new InMemoryEtapaRepository());
  });

  describe('etapas', () => {
    it('empieza vacío', async () => {
      expect(await service.getAll()).toEqual([]);
    });

    it('crea una etapa', async () => {
      const etapa = await service.create({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán' });
      expect(etapa).toMatchObject({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán', cosasPosibles: [] });
      expect(etapa.id).toBeDefined();
    });

    it('lista las etapas creadas', async () => {
      await service.create({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán' });
      await service.create({ numero: 2, ciudad: 'Taskent', pais: 'Uzbekistán' });
      expect(await service.getAll()).toHaveLength(2);
    });

    it('edita una etapa', async () => {
      const { id } = await service.create({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán' });
      const editada = await service.update(id, { numero: 1, ciudad: 'Almaty', pais: 'Kazajistán' });
      expect(editada?.ciudad).toBe('Almaty');
    });

    it('borrar una etapa devuelve undefined y ya no aparece en la lista', async () => {
      const { id } = await service.create({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán' });
      await service.delete(id);
      expect(await service.getAll()).toHaveLength(0);
    });

    it('editar una etapa inexistente devuelve null', async () => {
      expect(await service.update('id-falso', { numero: 99, ciudad: 'X', pais: 'Y' })).toBeNull();
    });
  });

  describe('cosas posibles', () => {
    it('añade una cosa posible a una etapa', async () => {
      const { id } = await service.create({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán' });
      const etapa = await service.addCosa(id, { nombre: 'Plov sin gluten', categoria: 'comida', sinGluten: true });
      expect(etapa?.cosasPosibles).toHaveLength(1);
      expect(etapa?.cosasPosibles[0]).toMatchObject({ nombre: 'Plov sin gluten', sinGluten: true });
    });

    it('edita una cosa posible', async () => {
      const { id } = await service.create({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán' });
      const conCosa = await service.addCosa(id, { nombre: 'Plov', categoria: 'comida' });
      const cosa = conCosa!.cosasPosibles[0];
      const editada = await service.updateCosa(id, { ...cosa, nombre: 'Plov sin gluten', sinGluten: true });
      expect(editada?.cosasPosibles[0].nombre).toBe('Plov sin gluten');
    });

    it('borra una cosa posible', async () => {
      const { id } = await service.create({ numero: 1, ciudad: 'Almatý', pais: 'Kazajistán' });
      const conCosa = await service.addCosa(id, { nombre: 'Plov', categoria: 'comida' });
      const cosaId = conCosa!.cosasPosibles[0].id;
      const resultado = await service.deleteCosa(id, cosaId);
      expect(resultado?.cosasPosibles).toHaveLength(0);
    });

    it('añadir a una etapa inexistente devuelve null', async () => {
      expect(await service.addCosa('id-falso', { nombre: 'X', categoria: 'sitio' })).toBeNull();
    });
  });
});
