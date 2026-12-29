import express, { type Express } from 'express';
import { APP_NAME, type HealthStatus } from '@sync-code/shared';

export function createApp(): Express {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    const payload: HealthStatus = {
      status: 'ok',
      service: APP_NAME,
      timestamp: new Date().toISOString(),
    };
    res.json(payload);
  });

  return app;
}
