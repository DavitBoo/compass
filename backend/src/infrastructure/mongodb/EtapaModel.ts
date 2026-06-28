import mongoose from 'mongoose';
import type { Etapa, CosaPosible } from '../../domain/types';

const cosaPosibleSchema = new mongoose.Schema<CosaPosible>({
  nombre:      { type: String, required: true },
  descripcion: { type: String },
  categoria: {
    type: String,
    required: true,
    enum: ['comida', 'sitio', 'persona', 'foto', 'experiencia'],
  },
  sinGluten: { type: Boolean },
});

const etapaSchema = new mongoose.Schema<Etapa>({
  numero:        { type: Number, required: true },
  ciudad:        { type: String, required: true },
  pais:          { type: String, required: true },
  cosasPosibles: { type: [cosaPosibleSchema], default: [] },
});

etapaSchema.set('toJSON', {
  transform(_doc, ret) {
    type Mutable = { [key: string]: unknown; _id?: unknown; __v?: unknown };
    const r = ret as unknown as Mutable;
    r['id'] = (r['_id'] as { toString(): string }).toString();
    delete r['_id'];
    delete r['__v'];
    if (Array.isArray(r['cosasPosibles'])) {
      r['cosasPosibles'] = (r['cosasPosibles'] as Mutable[]).map((c) => {
        c['id'] = (c['_id'] as { toString(): string }).toString();
        delete c['_id'];
        return c;
      });
    }
    return r;
  },
});

export const EtapaModel = mongoose.model<Etapa>('Etapa', etapaSchema);
