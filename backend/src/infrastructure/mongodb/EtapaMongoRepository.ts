import type { IEtapaRepository } from '../../domain/IEtapaRepository';
import type { Etapa, CosaPosible } from '../../domain/types';
import { EtapaModel } from './EtapaModel';

export class EtapaMongoRepository implements IEtapaRepository {
  async findAll(): Promise<Etapa[]> {
    const docs = await EtapaModel.find().sort({ numero: 1 });
    return docs.map((d) => d.toJSON() as Etapa);
  }

  async findById(id: string): Promise<Etapa | null> {
    const doc = await EtapaModel.findById(id);
    return doc ? (doc.toJSON() as Etapa) : null;
  }

  async create(data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa> {
    const doc = await new EtapaModel(data).save();
    return doc.toJSON() as Etapa;
  }

  async update(id: string, data: Omit<Etapa, 'id' | 'cosasPosibles'>): Promise<Etapa | null> {
    const doc = await EtapaModel.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true },
    );
    return doc ? (doc.toJSON() as Etapa) : null;
  }

  async delete(id: string): Promise<void> {
    await EtapaModel.findByIdAndDelete(id);
  }

  async addCosa(etapaId: string, data: Omit<CosaPosible, 'id'>): Promise<Etapa | null> {
    const doc = await EtapaModel.findByIdAndUpdate(
      etapaId,
      { $push: { cosasPosibles: data } },
      { new: true },
    );
    return doc ? (doc.toJSON() as Etapa) : null;
  }

  async updateCosa(etapaId: string, cosa: CosaPosible): Promise<Etapa | null> {
    const { id, ...fields } = cosa;
    const doc = await EtapaModel.findOneAndUpdate(
      { _id: etapaId, 'cosasPosibles._id': id },
      {
        $set: {
          'cosasPosibles.$.nombre':      fields.nombre,
          'cosasPosibles.$.descripcion': fields.descripcion,
          'cosasPosibles.$.categoria':   fields.categoria,
          'cosasPosibles.$.sinGluten':   fields.sinGluten,
        },
      },
      { new: true },
    );
    return doc ? (doc.toJSON() as Etapa) : null;
  }

  async deleteCosa(etapaId: string, cosaId: string): Promise<Etapa | null> {
    const doc = await EtapaModel.findByIdAndUpdate(
      etapaId,
      { $pull: { cosasPosibles: { _id: cosaId } } },
      { new: true },
    );
    return doc ? (doc.toJSON() as Etapa) : null;
  }
}
