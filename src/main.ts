import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Orígenes permitidos, separados por coma. Ej: FRONTEND_URL=https://floreria.com,https://www.floreria.com
  const allowedOrigins = (process.env.FRONTEND_URL ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app
    .useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
    .enableCors({ origin: allowedOrigins });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
