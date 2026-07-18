import type { INotaRepository } from '../../domain/INotaRepository';
import type { Nota, NotaConScore } from '../../domain/types';
import { NotaModel } from './NotaModel';

const VECTOR_INDEX = 'notas_vector_index';

interface AggResult {
  _id: { toString(): string };
  etapaId: string;
  texto: string;
  creadaEn: Date;
  score: number;
}

export class NotaMongoRepository implements INotaRepository {
  async crear(etapaId: string, texto: string, embedding: number[]): Promise<Nota> {
    const doc = await new NotaModel({ etapaId, texto, embedding }).save();
    return doc.toJSON() as unknown as Nota;
  }

  async buscarPorEtapa(etapaId: string): Promise<Nota[]> {
    const docs = await NotaModel.find({ etapaId }).sort({ creadaEn: -1 });
    return docs.map((d) => d.toJSON() as unknown as Nota);
  }

  async buscarSimilares(embedding: number[], limite: number): Promise<NotaConScore[]> {
    const resultados = await NotaModel.aggregate<AggResult>([
      {
        $vectorSearch: {
          index: VECTOR_INDEX,
          path: 'embedding',
          queryVector: embedding,
          numCandidates: Math.max(limite * 15, 100),
          limit: limite,
        },
      },
      {
        $project: {
          etapaId: 1,
          texto: 1,
          creadaEn: 1,
          score: { $meta: 'vectorSearchScore' },
        },
      },
    ]);

    return resultados.map((r) => ({
      id: r._id.toString(),
      etapaId: r.etapaId,
      texto: r.texto,
      creadaEn: new Date(r.creadaEn).toISOString(),
      score: r.score,
    }));
  }
}
