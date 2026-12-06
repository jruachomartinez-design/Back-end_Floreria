import { Test, TestingModule } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;
  const dataSource = { query: jest.fn() };
  const res = { status: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService, { provide: DataSource, useValue: dataSource }],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  it('responde "Hello World!" en la raíz', () => {
    expect(appController.getHello()).toBe('Hello World!');
  });

  it('health responde ok cuando la base de datos contesta', async () => {
    dataSource.query.mockResolvedValue([{ '?column?': 1 }]);
    const estado = await appController.health(res as never);
    expect(estado).toMatchObject({ status: 'ok', database: 'up' });
    expect(res.status).not.toHaveBeenCalled();
  });

  it('health responde 503 cuando la base de datos no contesta', async () => {
    dataSource.query.mockRejectedValue(new Error('timeout'));
    const estado = await appController.health(res as never);
    expect(estado).toMatchObject({ status: 'error', database: 'down' });
    expect(res.status).toHaveBeenCalledWith(503);
  });
});
