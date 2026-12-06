import { Test, TestingModule } from '@nestjs/testing';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { CustomerAddressesController } from './customer_addresses.controller';
import { CustomerAddressesService } from './customer_addresses.service';

describe('CustomerAddressesController', () => {
  let controller: CustomerAddressesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomerAddressesController],
      providers: [{ provide: CustomerAddressesService, useValue: {} }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<CustomerAddressesController>(
      CustomerAddressesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
