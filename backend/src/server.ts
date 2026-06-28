import { setServers } from 'node:dns/promises';
setServers(['1.1.1.1', '8.8.8.8']); // mongodb issue on node v24. SRV query related issue. Avalible on node v25.6.1

import express from 'express';
import cors from 'cors';
import { conectarDB } from './db';
import { etapaRouter } from './etapa.routes';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/ping', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api', etapaRouter);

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
