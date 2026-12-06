import { GUARDS_METADATA } from '@nestjs/common/constants';
import { ROLES_KEY } from './auth/roles.decorator';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { AuthController } from './auth/auth.controller';
import { PaymentsController } from './payments/payments.controller';
import { ProductsController } from './products/products.controller';
import { CategoriesController } from './categories/categories.controller';
import { UsersController } from './users/users.controller';
import { RolesController } from './roles/roles.controller';
import { AddressesController } from './addresses/addresses.controller';
import { CustomerAddressesController } from './customer_addresses/customer_addresses.controller';
import { OrdersController } from './orders/orders.controller';
import { OrderItemsController } from './order_items/order_items.controller';
import { ProductFavoritesController } from './product_favorites/product_favorites.controller';

/* eslint-disable @typescript-eslint/no-unsafe-function-type */
type Clase = { name: string; prototype: Record<string, Function> };

const CONTROLADORES: Clase[] = [
  AuthController,
  PaymentsController,
  ProductsController,
  CategoriesController,
  UsersController,
  RolesController,
  AddressesController,
  CustomerAddressesController,
  OrdersController,
  OrderItemsController,
  ProductFavoritesController,
] as unknown as Clase[];

const metodos = (C: Clase) =>
  Object.getOwnPropertyNames(C.prototype).filter((m) => m !== 'constructor');

const rolesDe = (C: Clase, m: string): string[] | null =>
  (Reflect.getMetadata(ROLES_KEY, C.prototype[m]) as string[] | undefined) ??
  (Reflect.getMetadata(ROLES_KEY, C) as string[] | undefined) ??
  null;

const guardsDe = (C: Clase, m: string): unknown[] => [
  ...((Reflect.getMetadata(GUARDS_METADATA, C) as unknown[]) ?? []),
  ...((Reflect.getMetadata(GUARDS_METADATA, C.prototype[m]) as unknown[]) ??
    []),
];

/**
 * Matriz de permisos (RNF de seguridad). Si alguien quita un @Roles('admin')
 * o un guard por error, esta prueba falla antes de llegar a producción.
 */
const SOLO_ADMIN: Record<string, string[]> = {
  ProductsController: ['create', 'update', 'updateAvailability', 'remove'],
  CategoriesController: ['create', 'update', 'remove'],
  UsersController: ['create', 'findAll', 'findOne', 'update', 'remove'],
  RolesController: ['create', 'findAll', 'findOne', 'update', 'remove'],
  AddressesController: ['findAll', 'findOne', 'update', 'remove'],
  OrdersController: ['notifications', 'update', 'remove'],
  OrderItemsController: ['update', 'remove'],
};

const PUBLICAS: Record<string, string[]> = {
  ProductsController: ['findAll', 'findOne'],
  CategoriesController: ['findAll', 'findOne'],
  AuthController: [
    'signup',
    'login',
    'verifyMfa',
    'refresh',
    'forgotPassword',
    'resetPassword',
    'securityQuestion',
    'resetWithAnswer',
  ],
};

describe('Controladores: permisos por ruta', () => {
  for (const C of CONTROLADORES) {
    for (const m of metodos(C)) {
      const soloAdmin = SOLO_ADMIN[C.name]?.includes(m) ?? false;
      const publica = PUBLICAS[C.name]?.includes(m) ?? false;
      const guards = guardsDe(C, m);

      if (soloAdmin) {
        it(`${C.name}.${m} solo la usa el administrador`, () => {
          expect(rolesDe(C, m)).toEqual(['admin']);
          expect(guards).toEqual(
            expect.arrayContaining([JwtAuthGuard, RolesGuard]),
          );
        });
      } else if (publica) {
        it(`${C.name}.${m} es pública y no exige rol`, () => {
          expect(rolesDe(C, m)).toBeNull();
        });
      } else {
        it(`${C.name}.${m} exige sesión iniciada`, () => {
          expect(guards).toContain(JwtAuthGuard);
          expect(rolesDe(C, m)).toBeNull();
        });
      }
    }
  }
});

describe('Controladores: delegan en su servicio', () => {
  // Servicio simulado: cualquier método devuelve una marca con su nombre.
  const servicio = () =>
    new Proxy({} as Record<string, jest.Mock>, {
      get: (t, p: string) =>
        (t[p] ??= jest.fn((...args: unknown[]) =>
          Promise.resolve({ metodo: p, args }),
        )),
    });
  // Un mismo objeto sirve como id, DTO, usuario del token y request.
  const arg = {
    sub: 7,
    sid: 1,
    role: 'customer',
    headers: { 'user-agent': 'jest' },
    ip: '127.0.0.1',
    email: 'ana@correo.com',
  };

  for (const C of CONTROLADORES) {
    for (const m of metodos(C)) {
      it(`${C.name}.${m}`, async () => {
        const Ctor = C as unknown as new (
          ...deps: unknown[]
        ) => Record<string, Function>;
        const controlador = new Ctor(servicio(), servicio());
        const resultado = (await controlador[m](arg, arg, arg)) as {
          metodo: string;
        };
        expect(typeof resultado.metodo).toBe('string');
      });
    }
  }
});
