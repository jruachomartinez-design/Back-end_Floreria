/**
 * Servidor para las pruebas E2E del frontend (Playwright).
 *
 * Reinicia la base de pruebas local, aplica las migraciones, carga datos de
 * ejemplo (un administrador, una categoría y productos) y levanta la API.
 * Igual que las pruebas de integración, se niega a usar una base que no sea local.
 */
import './e2e-env';
import './env';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { hash } from 'bcryptjs';
import { DataSource } from 'typeorm';
import { AppModule } from '../../src/app.module';
import { configureApp } from '../../src/app.setup';
import { getDatabaseOptions } from '../../src/database/database.config';

const ADMIN = { email: 'admin@zantedeschia.test', password: 'AdminE2e123' };

async function sembrarDatos() {
  const db = new DataSource(getDatabaseOptions());
  await db.initialize();
  await db.query('DROP SCHEMA public CASCADE; CREATE SCHEMA public;');
  await db.runMigrations();

  await db.query(
    `INSERT INTO users (role_id, first_name, last_name, email, password_hash)
     VALUES ((SELECT id FROM roles WHERE name = 'admin'), 'Admin', 'Florería', $1, $2)`,
    [ADMIN.email, await hash(ADMIN.password, 12)],
  );
  const [{ id: ramos }] = await db.query(
    `INSERT INTO categories (name, description) VALUES ('Ramos', 'Ramos de temporada') RETURNING id`,
  );
  await db.query(
    `INSERT INTO products (category_id, name, description, price, stock, is_active) VALUES
       ($1, 'Ramo de rosas rojas', 'Doce rosas rojas con follaje', 499, 20, true),
       ($1, 'Girasoles de campo', 'Ramo de girasoles frescos', 380, 15, true),
       ($1, 'Orquídea blanca', 'Orquídea en maceta de cerámica', 650, 5, true)`,
    [ramos],
  );
  await db.destroy();
}

async function main() {
  await sembrarDatos();
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  configureApp(app);
  await app.listen(Number(process.env.PORT));
  console.log(`API de pruebas E2E en http://localhost:${process.env.PORT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
