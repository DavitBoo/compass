import type { IEmbeddingProvider } from '../../domain/IEmbeddingProvider';

const MODELO = 'voyage-3-lite';

interface VoyageResponse {
  data: { embedding: number[] }[];
}

export class VoyageEmbeddingProvider implements IEmbeddingProvider {
  constructor(private readonly apiKey: string) {}

  async generarEmbedding(texto: string): Promise<number[]> {
    const res = await fetch('https://api.voyageai.com/v1/embeddings', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ input: texto, model: MODELO }),
    });

    if (!res.ok) {
      throw new Error(`Voyage AI respondió ${res.status}: ${await res.text()}`);
    }

    const data = (await res.json()) as VoyageResponse;
    return data.data[0].embedding;
  }
}
