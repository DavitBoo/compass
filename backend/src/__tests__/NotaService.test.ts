import { describe, it, expect, beforeEach } from 'vitest';
import { NotaService } from '../application/NotaService';
import type { INotaRepository } from '../domain/INotaRepository';
import type { IEmbeddingProvider } from '../domain/IEmbeddingProvider';
import type { Nota, NotaConScore } from '../domain/types';

// Repositorio en memoria: implementa el puerto sin tocar MongoDB ni Atlas Vector Search
class InMemoryNotaRepository implements INotaRepository {
  notas: (Nota & { embedding: number[] })[] = [];
  private nextId = 1;

  async crear(etapaId: string, texto: string, embedding: number[]): Promise<Nota> {
    const conEmbedding = { id: String(this.nextId++), etapaId, texto, creadaEn: new Date().toISOString(), embedding };
    this.notas.push(conEmbedding);
    const { embedding: _embedding, ...nota } = conEmbedding;
    return structuredClone(nota);
  }

  async buscarPorEtapa(etapaId: string): Promise<Nota[]> {
    return this.notas
      .filter((n) => n.etapaId === etapaId)
      .map(({ embedding: _embedding, ...nota }) => structuredClone(nota));
  }

  // similitud coseno simplificada: suficiente para verificar el orden en los tests
  async buscarSimilares(embedding: number[], limite: number): Promise<NotaConScore[]> {
    const distancia = (a: number[], b: number[]) =>
      Math.sqrt(a.reduce((acc, v, i) => acc + (v - b[i]) ** 2, 0));

    return this.notas
      .map(({ embedding: emb, ...nota }) => ({ ...nota, score: 1 / (1 + distancia(embedding, emb)) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limite);
  }
}

// Embeddings falsos: cada palabra clave se mapea a una dirección fija en el vector,
// así "gluten" y "celíaco" quedan cerca entre sí y lejos de "mapa"
class FakeEmbeddingProvider implements IEmbeddingProvider {
  private palabras = ['gluten', 'celiaco', 'mapa', 'tren'];

  async generarEmbedding(texto: string): Promise<number[]> {
    const t = texto.toLowerCase();
    return this.palabras.map((p) => (t.includes(p) ? 1 : 0));
  }
}

describe('NotaService', () => {
  let service: NotaService;

  beforeEach(() => {
    service = new NotaService(new InMemoryNotaRepository(), new FakeEmbeddingProvider());
  });

  it('crea una nota generando su embedding', async () => {
    const nota = await service.crearNota('etapa-1', 'El plov aquí no lleva gluten');
    expect(nota).toMatchObject({ etapaId: 'etapa-1', texto: 'El plov aquí no lleva gluten' });
    expect(nota.id).toBeDefined();
  });

  it('lista las notas de una etapa', async () => {
    await service.crearNota('etapa-1', 'Nota A');
    await service.crearNota('etapa-1', 'Nota B');
    await service.crearNota('etapa-2', 'Nota C');
    expect(await service.listarPorEtapa('etapa-1')).toHaveLength(2);
  });

  it('busca semánticamente y prioriza las notas más afines', async () => {
    await service.crearNota('etapa-1', 'Encontré un restaurante sin gluten cerca de la estación');
    await service.crearNota('etapa-1', 'El mapa del casco viejo tiene un error en la calle principal');
    await service.crearNota('etapa-2', 'Como celiaco hay que vigilar la contaminación cruzada');

    const resultados = await service.buscar('gluten celiaco');

    expect(resultados[0].texto).toContain('gluten');
    expect(resultados.at(-1)?.texto).toContain('mapa');
  });
});
