import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

/**
 * Registra una línea por petición: método, ruta, estado, duración, IP y
 * usuario (si trae token). Los 5xx salen como error y los 401/403/429 como
 * advertencia, para poder detectar fallos e intentos de acceso en los logs.
 * No se registran cuerpos ni cabeceras, para no escribir contraseñas o tokens.
 */
@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    const inicio = process.hrtime.bigint();

    res.on('finish', () => {
      const ruta = req.originalUrl.split('?')[0];
      // El health check de Render llega cada pocos segundos; no llena el log.
      if (ruta === '/health' && res.statusCode < 500) return;

      const ms = Number(process.hrtime.bigint() - inicio) / 1e6;
      const usuario = (req as Request & { user?: { sub?: number } }).user?.sub;
      const linea =
        `${req.method} ${ruta} ${res.statusCode} ${ms.toFixed(0)}ms ` +
        `ip=${req.ip ?? '-'}${usuario ? ` user=${usuario}` : ''}`;

      if (res.statusCode >= 500) this.logger.error(linea);
      else if ([401, 403, 429].includes(res.statusCode))
        this.logger.warn(linea);
      else this.logger.log(linea);
    });

    next();
  }
}
