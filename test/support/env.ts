/**
 * Variables de entorno de las pruebas de integración. Se asignan antes de que
 * Nest lea el .env, y como ConfigModule no sobrescribe variables existentes,
 * estas tienen prioridad sobre el .env local.
 *
 * Las pruebas BORRAN los datos de la base, así que solo se permite una base local
 * (la de la máquina o el contenedor "postgres" del CI), nunca la de Aiven.
 */
const env = process.env;

env.DB_HOST = env.TEST_DB_HOST ?? 'localhost';
env.DB_PORT = env.TEST_DB_PORT ?? '54329';
env.DB_USERNAME = env.TEST_DB_USERNAME ?? 'postgres';
env.DB_PASSWORD = env.TEST_DB_PASSWORD ?? 'postgres';
env.DB_NAME = env.TEST_DB_NAME ?? 'floreria_test';
env.DB_SSL = 'false';

env.JWT_SECRET = 'jwt-secret-de-pruebas-de-integracion-0123456789';
env.JWT_REFRESH_SECRET = 'refresh-secret-de-pruebas-de-integracion-0123456789';
env.MFA_ENCRYPTION_KEY = 'llave-mfa-de-pruebas';
env.FRONTEND_URL = env.TEST_FRONTEND_URL ?? 'http://localhost:5173';
// Sin Stripe real ni SMTP real: el cliente de Stripe se sustituye en las pruebas
// y los correos se capturan.
env.STRIPE_SECRET_KEY = '';
env.SMTP_HOST = '';
// Las pruebas hacen muchas peticiones seguidas; el límite se prueba por separado.
env.DISABLE_THROTTLE = 'true';

if (!['localhost', '127.0.0.1', 'postgres'].includes(env.DB_HOST)) {
  throw new Error(
    `Las pruebas de integración solo corren contra una base local (DB_HOST=${env.DB_HOST}).`,
  );
}
