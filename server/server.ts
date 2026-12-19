import cors from 'cors';
import dotenv from 'dotenv';
import express, { type Express } from 'express';
import { connectDatabase } from './config/db.ts';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.ts';
import contactRoutes from './routes/contactRoutes.ts';
import visitRoutes from './routes/visitRoutes.ts';

dotenv.config();

export function createApp(): Express {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const defaultOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'https://client-flax-nine-63.vercel.app',
  ];

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) {
          callback(null, true);
          return;
        }
        if (
          allowedOrigins.length === 0 ||
          allowedOrigins.includes(origin) ||
          defaultOrigins.includes(origin)
        ) {
          callback(null, true);
          return;
        }
        if (process.env.APP_URL && origin === process.env.APP_URL.trim()) {
          callback(null, true);
          return;
        }
        callback(new Error('Not allowed by CORS policy'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    })
  );

  app.use(express.json({ limit: '16kb' }));

  app.use(async (_req, _res, next) => {
    await connectDatabase();
    next();
  });

  app.get('/', (_req, res) => {
    res.json({ status: 'ok', service: 'portfolio-server' });
  });

  app.use('/api', contactRoutes);
  app.use('/api', visitRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

async function startServer(): Promise<void> {
  const app = createApp();
  const port = Number(process.env.PORT) || 3000;

  await connectDatabase();

  app.listen(port, '0.0.0.0', () => {
    console.info(`Portfolio backend server listening on http://localhost:${port}`);
  });
}

if (!process.env.VERCEL) {
  startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
}
