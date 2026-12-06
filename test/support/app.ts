import { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { authenticator } from 'otplib';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../../src/app.module';
import { configureApp } from '../../src/app.setup';
import { MailService } from '../../src/auth/mail.service';
import { STRIPE_CLIENT } from '../../src/payments/payments.constants';

export const PASSWORD = 'Segura123';

/** Stripe simulado en memoria: las pruebas deciden si un cobro se completa. */
export class FakeStripe {
  intents = new Map<string, Record<string, any>>();
  private next = 1;
  paymentIntents = {
    create: (params: Record<string, any>) => {
      const id = `pi_test${this.next++}`;
      const intent = {
        id,
        client_secret: `${id}_secret_x`,
        status: 'requires_payment_method',
        amount: params.amount,
        amount_received: 0,
        currency: params.currency,
        metadata: params.metadata,
      };
      this.intents.set(id, intent);
      return Promise.resolve(intent);
    },
    retrieve: (id: string) => {
      const intent = this.intents.get(id);
      return intent
        ? Promise.resolve(intent)
        : Promise.reject(new Error('No such payment_intent'));
    },
  };

  /** Equivale a que el cliente pague con la tarjeta 4242 en el navegador. */
  pay(clientSecret: string) {
    const intent = this.intents.get(clientSecret.split('_secret_')[0])!;
    intent.status = 'succeeded';
    intent.amount_received = intent.amount;
    return intent.id as string;
  }
}

export interface TestContext {
  app: INestApplication;
  http: ReturnType<typeof request>;
  db: DataSource;
  stripe: FakeStripe;
  mails: { to: string; subject: string; text: string }[];
}

export async function createTestApp(): Promise<TestContext> {
  const stripe = new FakeStripe();
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(STRIPE_CLIENT)
    .useValue(stripe)
    .compile();

  const app = moduleRef.createNestApplication<NestExpressApplication>({
    logger: false,
  });
  configureApp(app);
  await app.init();

  const db = app.get(DataSource);
  const host = (db.options as { host?: string }).host;
  if (!['localhost', '127.0.0.1', 'postgres'].includes(host ?? '')) {
    throw new Error(
      `Base de pruebas no local (${host}); se cancelan las pruebas.`,
    );
  }

  // Los correos no se envían: se guardan para revisarlos en las pruebas.
  const mails: TestContext['mails'] = [];
  jest
    .spyOn(app.get(MailService), 'send')
    .mockImplementation((to: string, subject: string, text: string) => {
      mails.push({ to, subject, text });
      return Promise.resolve();
    });

  return { app, http: request(app.getHttpServer()), db, stripe, mails };
}

/** Borra los datos entre pruebas; conserva los roles y el historial de migraciones. */
export async function resetDatabase(db: DataSource) {
  const tablas: { tablename: string }[] = await db.query(
    `SELECT tablename FROM pg_tables WHERE schemaname = 'public'
     AND tablename NOT IN ('roles', 'typeorm_migrations')`,
  );
  if (tablas.length) {
    await db.query(
      `TRUNCATE ${tablas.map((t) => `"${t.tablename}"`).join(', ')} RESTART IDENTITY CASCADE`,
    );
  }
}

let contador = 0;

export interface Cuenta {
  id: number;
  email: string;
  token: string;
  refresh: string;
  auth: { Authorization: string };
}

export async function registrarCliente(
  ctx: TestContext,
  datos: Record<string, unknown> = {},
): Promise<Cuenta> {
  const email = `cliente${++contador}@prueba.mx`;
  const res = await ctx.http
    .post('/auth/signup')
    .send({
      first_name: 'Ana',
      last_name: 'López',
      email,
      password: PASSWORD,
      ...datos,
    })
    .expect(201);
  return cuenta(res.body);
}

export async function crearAdmin(ctx: TestContext): Promise<Cuenta> {
  const cliente = await registrarCliente(ctx);
  await ctx.db.query(
    `UPDATE users SET role_id = (SELECT id FROM roles WHERE name = 'admin') WHERE id = $1`,
    [cliente.id],
  );
  const res = await ctx.http
    .post('/auth/login')
    .send({ email: cliente.email, password: PASSWORD })
    .expect(200);
  return cuenta(res.body);
}

function cuenta(body: any): Cuenta {
  return {
    id: body.user.id,
    email: body.user.email,
    token: body.access_token,
    refresh: body.refresh_token,
    auth: { Authorization: `Bearer ${body.access_token}` },
  };
}

/** Crea una categoría y un producto activo. */
export async function crearProducto(
  ctx: TestContext,
  admin: Cuenta,
  datos: Record<string, unknown> = {},
) {
  const categoria = await ctx.http
    .post('/categories')
    .set(admin.auth)
    .send({ name: `Ramos ${++contador}` })
    .expect(201);
  const producto = await ctx.http
    .post('/products')
    .set(admin.auth)
    .send({
      name: 'Ramo de rosas rojas',
      description: 'Doce rosas rojas',
      price: 499,
      stock: 10,
      categoryId: categoria.body.id,
      ...datos,
    })
    .expect(201);
  return producto.body as { id: number; categoryId: number; stock: number };
}

/** Registra la dirección del cliente y devuelve el id de customer-address. */
export async function crearDireccion(ctx: TestContext, cliente: Cuenta) {
  const direccion = await ctx.http
    .post('/addresses')
    .set(cliente.auth)
    .send({
      street: 'Av. Morelos',
      number: '120',
      neighborhood: 'Centro',
      city: 'Torreón',
    })
    .expect(201);
  const vinculo = await ctx.http
    .post('/customer-addresses')
    .set(cliente.auth)
    .send({ addressId: direccion.body.id })
    .expect(201);
  return vinculo.body.id as number;
}

export function datosPedido(customerAddressId: number) {
  return {
    customerAddressId,
    order_date: '2026-12-24T12:00:00.000Z',
    status: 'reserved',
    delivery_street: 'Av. Morelos',
    delivery_number: '120',
    delivery_neighborhood: 'Centro',
    delivery_city: 'Torreón',
  };
}

export const codigoMfa = (secret: string) => authenticator.generate(secret);
