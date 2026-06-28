import { Router } from 'express';
import type { Request, Response } from 'express';
import type { EtapaService } from '../../application/EtapaService';
import type { CosaPosible } from '../../domain/types';

export function buildEtapaRouter(service: EtapaService): Router {
  const router = Router();

  router.get('/etapas', async (_req: Request, res: Response) => {
    try {
      res.json(await service.getAll());
    } catch {
      res.status(500).json({ error: 'Error al obtener etapas' });
    }
  });

  router.post('/etapas', async (req: Request, res: Response) => {
    try {
      res.status(201).json(await service.create(req.body));
    } catch {
      res.status(500).json({ error: 'Error al crear etapa' });
    }
  });

  router.put('/etapas/:id', async (req: Request, res: Response) => {
    try {
      const etapa = await service.update(req.params.id, req.body);
      if (!etapa) { res.status(404).json({ error: 'Etapa no encontrada' }); return; }
      res.json(etapa);
    } catch {
      res.status(500).json({ error: 'Error al editar etapa' });
    }
  });

  router.delete('/etapas/:id', async (req: Request, res: Response) => {
    try {
      await service.delete(req.params.id);
      res.status(204).send();
    } catch {
      res.status(500).json({ error: 'Error al borrar etapa' });
    }
  });

  router.post('/etapas/:etapaId/cosas', async (req: Request, res: Response) => {
    try {
      const etapa = await service.addCosa(req.params.etapaId, req.body);
      if (!etapa) { res.status(404).json({ error: 'Etapa no encontrada' }); return; }
      res.status(201).json(etapa);
    } catch {
      res.status(500).json({ error: 'Error al crear cosa posible' });
    }
  });

  router.put('/etapas/:etapaId/cosas/:cosaId', async (req: Request, res: Response) => {
    try {
      const cosa: CosaPosible = { ...req.body, id: req.params.cosaId };
      const etapa = await service.updateCosa(req.params.etapaId, cosa);
      if (!etapa) { res.status(404).json({ error: 'Etapa o cosa no encontrada' }); return; }
      res.json(etapa);
    } catch {
      res.status(500).json({ error: 'Error al editar cosa posible' });
    }
  });

  router.delete('/etapas/:etapaId/cosas/:cosaId', async (req: Request, res: Response) => {
    try {
      const etapa = await service.deleteCosa(req.params.etapaId, req.params.cosaId);
      if (!etapa) { res.status(404).json({ error: 'Etapa no encontrada' }); return; }
      res.status(204).send();
    } catch {
      res.status(500).json({ error: 'Error al borrar cosa posible' });
    }
  });

  return router;
}
