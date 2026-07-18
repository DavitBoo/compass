import type { INotaRepository } from '../domain/INotaRepository';
import type { IEmbeddingProvider } from '../domain/IEmbeddingProvider';
import type { Nota, NotaConScore } from '../domain/types';

export class NotaService {
  constructor(
    private readonly repo: INotaRepository,
    private readonly embeddings: IEmbeddingProvider,
  ) {}

  async crearNota(etapaId: string, texto: string): Promise<Nota> {
    const embedding = await this.embeddings.generarEmbedding(texto);
    return this.repo.crear(etapaId, texto, embedding);
  }

  listarPorEtapa(etapaId: string): Promise<Nota[]> {
    return this.repo.buscarPorEtapa(etapaId);
  }

  async buscar(query: string, limite = 5): Promise<NotaConScore[]> {
    const embedding = await this.embeddings.generarEmbedding(query);
    return this.repo.buscarSimilares(embedding, limite);
  }
}
