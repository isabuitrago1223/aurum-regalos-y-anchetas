import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {
  console.error('Error no controlado de la API:', err);
  
  const status = err.status || 500;
  const message = err.message || 'Ocurrió un error interno en el servidor.';
  
  res.status(status).json({
    error: message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
}
