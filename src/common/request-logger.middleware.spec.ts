import { EventEmitter } from 'events';
import { Logger } from '@nestjs/common';
import type { Request, Response } from 'express';
import { RequestLoggerMiddleware } from './request-logger.middleware';

function peticion(url: string, status: number, user?: { sub: number }) {
  const req = {
    method: 'GET',
    originalUrl: url,
    ip: '10.0.0.1',
    user,
  } as unknown as Request;
  const res = Object.assign(new EventEmitter(), {
    statusCode: status,
  }) as unknown as Response;
  return { req, res };
}

describe('RequestLoggerMiddleware', () => {
  const middleware = new RequestLoggerMiddleware();
  let log: jest.SpyInstance;
  let warn: jest.SpyInstance;
  let error: jest.SpyInstance;

  beforeEach(() => {
    log = jest.spyOn(Logger.prototype, 'log').mockImplementation();
    warn = jest.spyOn(Logger.prototype, 'warn').mockImplementation();
    error = jest.spyOn(Logger.prototype, 'error').mockImplementation();
  });
  afterEach(() => jest.restoreAllMocks());

  const correr = (url: string, status: number, user?: { sub: number }) => {
    const { req, res } = peticion(url, status, user);
    const next = jest.fn();
    middleware.use(req, res, next);
    expect(next).toHaveBeenCalled();
    res.emit('finish');
  };

  it('registra método, ruta sin query, estado, IP y usuario', () => {
    correr('/products?search=rosa', 200, { sub: 4 });
    expect(log).toHaveBeenCalledWith(
      expect.stringMatching(/^GET \/products 200 \d+ms ip=10\.0\.0\.1 user=4$/),
    );
  });

  it('marca 401/403/429 como advertencia y 5xx como error', () => {
    correr('/orders', 401);
    correr('/orders', 500);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('/orders 401'));
    expect(error).toHaveBeenCalledWith(expect.stringContaining('/orders 500'));
  });

  it('no registra el health check salvo que falle', () => {
    correr('/health', 200);
    expect(log).not.toHaveBeenCalled();
    correr('/health', 503);
    expect(error).toHaveBeenCalled();
  });
});
