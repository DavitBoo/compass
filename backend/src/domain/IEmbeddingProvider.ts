export interface IEmbeddingProvider {
  generarEmbedding(texto: string): Promise<number[]>;
}
