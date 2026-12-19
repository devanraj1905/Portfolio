import type { NextFunction, Request, Response } from 'express';

export interface AppError extends Error {
  statusCode?: number;
}

export function notFoundHandler(req: Request, res: Response, next: NextFunction): void {
  if (req.path.startsWith('/api/')) {
    res.status(404).json({
      success: false,
      message: `API route not found: ${req.method} ${req.originalUrl}`,
    });
    return;
  }
  next();
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
  const isProd = process.env.NODE_ENV === 'production';

  if (err.name === 'SyntaxError' && statusCode === 400) {
    res.status(400).json({
      success: false,
      message: 'Malformed JSON request body.',
    });
    return;
  }

  console.error('[Server Error]', err.message);

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500 && isProd
        ? 'An unexpected server error occurred. Please try again later.'
        : err.message || 'An unexpected error occurred.',
  });
}
