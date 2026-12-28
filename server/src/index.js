import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    app: 'Aviator Predictor Pro',
    version: '0.1.0',
    apiSources: 'pending',
    message: 'Backend ready; no live game source connected.'
  });
});

app.get('/api/connectors', (_req, res) => {
  res.json([
    { id: 'spribe', name: 'SPRIBE', status: 'pending' },
    { id: 'studio', name: 'STUDIO', status: 'pending' },
    { id: 'bet261', name: 'BET261', status: 'pending' },
    { id: '1xbet', name: '1XBET', status: 'pending' },
    { id: 'flashbet', name: 'FLASHBET', status: 'pending' }
  ]);
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`Aviator Predictor Pro API listening on ${port}`));