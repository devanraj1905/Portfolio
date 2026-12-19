import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { connectDatabase } from './config/db.ts';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.ts';
import contactRoutes from './routes/contactRoutes.ts';
import visitRoutes from './routes/visitRoutes.ts';

dotenv.config();

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // CORS configuration supporting configured origins + standalone Vite dev origin
  const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const defaultDevOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];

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
          defaultDevOrigins.includes(origin)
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

  await connectDatabase();

  app.get('/', (_req, res) => {
    res.json({ status: 'ok', service: 'portfolio-server' });
  });

  app.use('/api', contactRoutes);
  app.use('/api', visitRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  app.listen(port, '0.0.0.0', () => {
    console.info(`Portfolio backend server listening on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
