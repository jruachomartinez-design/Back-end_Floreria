import './env';
import { DataSource } from 'typeorm';
import { getDatabaseOptions } from '../../src/database/database.config';

/** Deja la base de pruebas vacía y con todas las migraciones aplicadas. */
export default async function globalSetup() {
  const dataSource = new DataSource(getDatabaseOptions());
  await dataSource.initialize();
  await dataSource.query('DROP SCHEMA public CASCADE; CREATE SCHEMA public;');
  await dataSource.runMigrations();
  await dataSource.destroy();
}
