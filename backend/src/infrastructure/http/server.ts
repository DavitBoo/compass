import { setServers } from 'node:dns/promises';
setServers(['1.1.1.1', '8.8.8.8']); // mongodb issue on node v24. SRV query related issue. Avalible on node v25.6.1

import express from 'express';
import cors from 'cors';
import { conectarDB } from '../mongodb/db';
import { EtapaMongoRepository } from '../mongodb/EtapaMongoRepository';
import { EtapaService } from '../../application/EtapaService';
import { buildEtapaRouter } from './etapa.routes';
import { createGlutenRouter } from './gluten.routes';
import { GroqGlutenEvaluador } from '../ai/GroqGlutenEvaluador';

const repo    = new EtapaMongoRepository();
const service = new EtapaService(repo);
const glutenEvaluador = new GroqGlutenEvaluador(process.env.GROQ_API_KEY ?? '');

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.get('/api/ping', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api', buildEtapaRouter(service));
app.use('/api', createGlutenRouter(glutenEvaluador));

const PORT = process.env.PORT ?? 3001;

conectarDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error al conectar a MongoDB:', err);
    process.exit(1);
  });
