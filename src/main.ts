import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Orígenes permitidos, separados por coma. Ej: FRONTEND_URL=https://floreria.com,https://www.floreria.com
  const allowedOrigins = (process.env.FRONTEND_URL ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  // Cabeceras de seguridad HTTP (X-Content-Type-Options, HSTS, X-Frame-Options, etc.).
  app.use(helmet());

  app
    .useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
    // Aplica @Exclude() de las entidades (p. ej. password_hash) en cada respuesta.
    .useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)))
    .enableCors({ origin: allowedOrigins });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
