import { Router } from 'express';
import type { Request, Response } from 'express';
import { EtapaModel } from './etapa.model';
import type { CosaPosible } from './types';

export const etapaRouter = Router();

// GET /api/etapas
etapaRouter.get('/etapas', async (_req: Request, res: Response) => {
  try {
    const etapas = await EtapaModel.find().sort({ numero: 1 });
    res.json(etapas.map((e) => e.toJSON()));
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener etapas' });
  }
});

// POST /api/etapas
etapaRouter.post('/etapas', async (req: Request, res: Response) => {
  try {
    const etapa = new EtapaModel(req.body);
    await etapa.save();
    res.status(201).json(etapa.toJSON());
  } catch (err) {
    res.status(500).json({ error: 'Error al crear etapa' });
  }
});

// PUT /api/etapas/:id
etapaRouter.put('/etapas/:id', async (req: Request, res: Response) => {
  try {
    const { numero, ciudad, pais } = req.body as { numero: number; ciudad: string; pais: string };
    const etapa = await EtapaModel.findByIdAndUpdate(
      req.params.id,
      { $set: { numero, ciudad, pais } },
      { new: true },
    );
    if (!etapa) { res.status(404).json({ error: 'Etapa no encontrada' }); return; }
    res.json(etapa.toJSON());
  } catch (err) {
    res.status(500).json({ error: 'Error al editar etapa' });
  }
});

// DELETE /api/etapas/:id
etapaRouter.delete('/etapas/:id', async (req: Request, res: Response) => {
  try {
    await EtapaModel.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error al borrar etapa' });
  }
});

// POST /api/etapas/:etapaId/cosas
etapaRouter.post('/etapas/:etapaId/cosas', async (req: Request, res: Response) => {
  try {
    const cosa = req.body as Omit<CosaPosible, 'id'>;
    const etapa = await EtapaModel.findByIdAndUpdate(
      req.params.etapaId,
      { $push: { cosasPosibles: cosa } },
      { new: true },
    );
    if (!etapa) { res.status(404).json({ error: 'Etapa no encontrada' }); return; }
    res.status(201).json(etapa.toJSON());
  } catch (err) {
    res.status(500).json({ error: 'Error al crear cosa posible' });
  }
});

// PUT /api/etapas/:etapaId/cosas/:cosaId
etapaRouter.put('/etapas/:etapaId/cosas/:cosaId', async (req: Request, res: Response) => {
  try {
    const { nombre, descripcion, categoria, sinGluten } = req.body as CosaPosible;
    const etapa = await EtapaModel.findOneAndUpdate(
      { _id: req.params.etapaId, 'cosasPosibles._id': req.params.cosaId },
      {
        $set: {
          'cosasPosibles.$.nombre':      nombre,
          'cosasPosibles.$.descripcion': descripcion,
          'cosasPosibles.$.categoria':   categoria,
          'cosasPosibles.$.sinGluten':   sinGluten,
        },
      },
      { new: true },
    );
    if (!etapa) { res.status(404).json({ error: 'Etapa o cosa no encontrada' }); return; }
    res.json(etapa.toJSON());
  } catch (err) {
    res.status(500).json({ error: 'Error al editar cosa posible' });
  }
});

// DELETE /api/etapas/:etapaId/cosas/:cosaId
etapaRouter.delete('/etapas/:etapaId/cosas/:cosaId', async (req: Request, res: Response) => {
  try {
    const etapa = await EtapaModel.findByIdAndUpdate(
      req.params.etapaId,
      { $pull: { cosasPosibles: { _id: req.params.cosaId } } },
      { new: true },
    );
    if (!etapa) { res.status(404).json({ error: 'Etapa no encontrada' }); return; }
    res.json(etapa.toJSON());
  } catch (err) {
    res.status(500).json({ error: 'Error al borrar cosa posible' });
  }
});
