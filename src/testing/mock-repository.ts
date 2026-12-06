import { Repository, ObjectLiteral } from 'typeorm';

export type MockRepository<T extends ObjectLiteral = ObjectLiteral> = {
  [K in keyof Repository<T>]?: jest.Mock;
};

/** Repositorio de TypeORM simulado para pruebas unitarias (sin base de datos). */
export const createMockRepository = <
  T extends ObjectLiteral = ObjectLiteral,
>(): MockRepository<T> => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  count: jest.fn(),
  create: jest.fn((entity: unknown) => entity),
  save: jest.fn((entity: unknown) => Promise.resolve(entity)),
  preload: jest.fn(),
  remove: jest.fn(),
  update: jest.fn(),
  softRemove: jest.fn(),
  createQueryBuilder: jest.fn(),
});
