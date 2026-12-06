import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';

/**
 * Configuración común de la aplicación. La usan main.ts y las pruebas de
 * integración, para que las pruebas ejerciten exactamente lo mismo que producción.
 */
export function configureApp(app: NestExpressApplication) {
  // Orígenes permitidos, separados por coma. Ej: FRONTEND_URL=https://floreria.com,https://www.floreria.com
  const allowedOrigins = (process.env.FRONTEND_URL ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  // En Render la app corre detrás de un proxy: así req.ip es la IP real del
  // cliente (la usan el límite de peticiones, los logs y las sesiones).
  app.set('trust proxy', 1);

  // Cabeceras de seguridad HTTP (X-Content-Type-Options, HSTS, X-Frame-Options, etc.).
  app.use(helmet());

  app
    .useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
    // Aplica @Exclude() de las entidades (p. ej. password_hash) en cada respuesta.
    .useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)))
    .enableCors({ origin: allowedOrigins });

  return app;
}
