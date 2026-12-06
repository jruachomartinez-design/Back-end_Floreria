import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CustomerAddressesService } from './customer_addresses.service';
import { CustomerAddress } from './entities/customer_address.entity';
import { User } from '../users/entities/user.entity';
import { Address } from '../addresses/entities/address.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

const customer = { sub: 7, role: 'customer', sid: 1 };

describe('CustomerAddressesService', () => {
  let service: CustomerAddressesService;
  let customerAddresses: MockRepository;
  let users: MockRepository;
  let addresses: MockRepository;

  beforeEach(async () => {
    customerAddresses = createMockRepository();
    users = createMockRepository();
    addresses = createMockRepository();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CustomerAddressesService,
        {
          provide: getRepositoryToken(CustomerAddress),
          useValue: customerAddresses,
        },
        { provide: getRepositoryToken(User), useValue: users },
        { provide: getRepositoryToken(Address), useValue: addresses },
      ],
    }).compile();

    service = module.get(CustomerAddressesService);
    users.findOneBy!.mockImplementation(({ id }: { id: number }) =>
      Promise.resolve({ id }),
    );
    addresses.findOneBy!.mockResolvedValue({ id: 3 });
    customerAddresses.findOne!.mockResolvedValue(null);
  });

  it('vincula la dirección al usuario del token', async () => {
    const relation = await service.create(
      { userId: 99, addressId: 3 },
      customer,
    );

    expect(users.findOneBy).toHaveBeenCalledWith({ id: 7 });
    expect(relation.user).toEqual({ id: 7 });
  });

  it('no permite consultar la dirección de otro cliente', async () => {
    customerAddresses.findOne!.mockResolvedValue({ id: 1, userId: 50 });

    await expect(service.findOne(1, customer)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('un cliente no puede reasignar su dirección a otro usuario', async () => {
    customerAddresses.findOne!.mockResolvedValue({
      id: 1,
      userId: 7,
      user: { id: 7 },
    });

    const updated = await service.update(1, { userId: 50 }, customer);

    expect(updated.user).toEqual({ id: 7 });
    expect(users.findOneBy).not.toHaveBeenCalledWith({ id: 50 });
  });
});
