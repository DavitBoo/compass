import { Router } from 'express';
import type { Request, Response } from 'express';
import type { NotaService } from '../../application/NotaService';

export function buildNotaRouter(service: NotaService): Router {
  const router = Router();

  router.post('/etapas/:etapaId/notas', async (req: Request, res: Response) => {
    const { texto } = req.body as { texto?: string };
    if (!texto || typeof texto !== 'string' || texto.trim() === '') {
      res.status(400).json({ error: 'El campo "texto" es obligatorio.' });
      return;
    }
    try {
      const nota = await service.crearNota(req.params.etapaId, texto.trim());
      res.status(201).json(nota);
    } catch (err) {
      console.error('Error al crear nota:', err);
      res.status(500).json({ error: 'No se pudo crear la nota.' });
    }
  });

  router.get('/etapas/:etapaId/notas', async (req: Request, res: Response) => {
    try {
      res.json(await service.listarPorEtapa(req.params.etapaId));
    } catch (err) {
      console.error('Error al listar notas:', err);
      res.status(500).json({ error: 'No se pudieron obtener las notas.' });
    }
  });

  router.get('/notas/buscar', async (req: Request, res: Response) => {
    const q = req.query.q;
    if (!q || typeof q !== 'string' || q.trim() === '') {
      res.status(400).json({ error: 'El parámetro "q" es obligatorio.' });
      return;
    }
    try {
      res.json(await service.buscar(q.trim()));
    } catch (err) {
      console.error('Error al buscar notas:', err);
      res.status(500).json({ error: 'No se pudo realizar la búsqueda.' });
    }
  });

  return router;
}
