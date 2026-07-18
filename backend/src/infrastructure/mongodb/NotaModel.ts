import mongoose from 'mongoose';

interface NotaDoc {
  etapaId: string;
  texto: string;
  creadaEn: Date;
  embedding: number[];
}

const notaSchema = new mongoose.Schema<NotaDoc>({
  etapaId:   { type: String, required: true },
  texto:     { type: String, required: true },
  creadaEn:  { type: Date, default: Date.now },
  embedding: { type: [Number], required: true, select: false },
});

notaSchema.set('toJSON', {
  transform(_doc, ret) {
    type Mutable = { [key: string]: unknown; _id?: unknown; __v?: unknown };
    const r = ret as unknown as Mutable;
    r['id'] = (r['_id'] as { toString(): string }).toString();
    delete r['_id'];
    delete r['__v'];
    delete r['embedding'];
    if (r['creadaEn'] instanceof Date) {
      r['creadaEn'] = r['creadaEn'].toISOString();
    }
    return r;
  },
});

export const NotaModel = mongoose.model<NotaDoc>('Nota', notaSchema);
