import mongoose from 'mongoose';
import type { Etapa, CosaPosible } from './types';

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

// Convierte _id (ObjectId) → id (string) para que el frontend reciba
// la misma forma { id, ciudad, ... } que tenía con los mocks.
etapaSchema.set('toJSON', {
  transform(_doc, ret) {
    ret.id = (ret._id as { toString(): string }).toString();
    delete ret._id;
    delete ret.__v;
    if (Array.isArray(ret.cosasPosibles)) {
      ret.cosasPosibles = (ret.cosasPosibles as Record<string, unknown>[]).map((c) => {
        c.id = (c._id as { toString(): string }).toString();
        delete c._id;
        return c;
      });
    }
    return ret;
  },
});

export const EtapaModel = mongoose.model<Etapa>('Etapa', etapaSchema);
