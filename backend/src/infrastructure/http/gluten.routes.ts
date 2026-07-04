import { Router } from 'express';
import type { IGlutenEvaluador } from '../../domain/IGlutenEvaluador';

export function createGlutenRouter(evaluador: IGlutenEvaluador): Router {
  const router = Router();

  router.post('/evaluar-gluten', async (req, res) => {
    const { plato, descripcion } = req.body as { plato?: string; descripcion?: string };

    if (!plato || typeof plato !== 'string' || plato.trim() === '') {
      res.status(400).json({ error: 'El campo "plato" es obligatorio.' });
      return;
    }

    try {
      const resultado = await evaluador.evaluar(plato.trim(), descripcion?.trim());
      res.json(resultado);
    } catch (err) {
      console.error('Error al evaluar gluten:', err);
      res.status(500).json({ error: 'No se pudo evaluar el plato.' });
    }
  });

  return router;
}
