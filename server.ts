import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import crearPreferenciaHandler from './api/crear-preferencia.js';
import createPreferenceHandler from './api/create-preference.js';
import notifyOrderHandler from './api/notify-order.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/create-preference', async (req, res) => {
    await createPreferenceHandler(req, res);
  });

  app.post('/api/crear-preferencia', async (req, res) => {
    await crearPreferenciaHandler(req, res);
  });

  app.post('/api/notify-order', async (req, res) => {
    await notifyOrderHandler(req, res);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Miga'mía Bakehouse server running on http://localhost:${PORT}`);
  });
}

startServer();
