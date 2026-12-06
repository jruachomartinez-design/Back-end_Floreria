import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { compare } from 'bcryptjs';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { Role } from '../roles/entities/role.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

describe('UsersService', () => {
  let service: UsersService;
  let usuarios: MockRepository<User>;
  let roles: MockRepository<Role>;

  const rolCliente = { id: 2, name: 'customer' } as Role;
  const usuario = (extra: Partial<User> = {}) =>
    ({
      id: 5,
      first_name: 'Ana',
      last_name: 'López',
      second_last_name: null,
      email: 'ana@correo.com',
      phone: null,
      password_hash: 'hash',
      role: rolCliente,
      ...extra,
    }) as User;

  beforeEach(async () => {
    usuarios = createMockRepository<User>();
    roles = createMockRepository<Role>();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: usuarios },
        { provide: getRepositoryToken(Role), useValue: roles },
      ],
    }).compile();
    service = module.get(UsersService);
  });

  describe('register', () => {
    const datos = {
      first_name: '  Ana ',
      last_name: 'López',
      email: '  ANA@Correo.com ',
      password: 'Segura123',
      phone: ' ',
    };

    it('normaliza el correo, asigna rol cliente y guarda la contraseña con bcrypt', async () => {
      usuarios.findOne!.mockResolvedValue(null);
      roles.findOne!.mockResolvedValue(rolCliente);

      const u = await service.register(datos);

      expect(u.email).toBe('ana@correo.com');
      expect(u.first_name).toBe('Ana');
      expect(u.phone).toBeNull();
      expect(u.roleId).toBe(2);
      expect(u.password_hash).not.toBe('Segura123');
      expect(await compare('Segura123', u.password_hash)).toBe(true);
    });

    it('rechaza un correo ya registrado', async () => {
      usuarios.findOne!.mockResolvedValue(usuario());
      await expect(service.register(datos as never)).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('falla si no existe el rol cliente', async () => {
      usuarios.findOne!.mockResolvedValue(null);
      roles.findOne!.mockResolvedValue(null);
      await expect(service.register(datos as never)).rejects.toBeInstanceOf(
        InternalServerErrorException,
      );
    });

    it('convierte la violación de unicidad de la base (23505) en 409', async () => {
      usuarios.findOne!.mockResolvedValue(null);
      roles.findOne!.mockResolvedValue(rolCliente);
      usuarios.save!.mockRejectedValue({ driverError: { code: '23505' } });
      await expect(service.register(datos as never)).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('rechaza un nombre vacío', async () => {
      usuarios.findOne!.mockResolvedValue(null);
      roles.findOne!.mockResolvedValue(rolCliente);
      await expect(
        service.register({ ...datos, first_name: '   ' }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });
  });

  it('create devuelve el usuario sin el hash de la contraseña', async () => {
    usuarios.findOne!.mockResolvedValue(null);
    roles.findOne!.mockResolvedValue(rolCliente);
    const r = await service.create({
      first_name: 'A',
      last_name: 'B',
      email: 'a@b.mx',
      password: 'Segura123',
    });
    expect(r).not.toHaveProperty('password_hash');
    expect(r.role).toBe('customer');
  });

  it('findAll y findOne responden sin datos sensibles', async () => {
    usuarios.find!.mockResolvedValue([usuario()]);
    usuarios.findOne!.mockResolvedValue(usuario());
    expect((await service.findAll())[0]).not.toHaveProperty('password_hash');
    expect(await service.findOne(5)).toMatchObject({ id: 5, role: 'customer' });
  });

  it('findOne responde 404 si no existe', async () => {
    usuarios.findOne!.mockResolvedValue(null);
    await expect(service.findOne(1)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('busca por correo sin importar mayúsculas', async () => {
    await service.findByEmailWithRole(' ANA@correo.com ');
    expect(usuarios.findOne).toHaveBeenCalledWith(
      expect.objectContaining({ where: { email: 'ana@correo.com' } }),
    );
    await service.findByIdWithRole(5);
    expect(usuarios.findOne).toHaveBeenLastCalledWith(
      expect.objectContaining({ where: { id: 5 } }),
    );
  });

  describe('update', () => {
    it('exige al menos un campo', async () => {
      await expect(service.update(5, {})).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('actualiza datos y vuelve a hashear la contraseña', async () => {
      usuarios
        .findOne!.mockResolvedValueOnce(usuario())
        .mockResolvedValueOnce(null);
      const r = await service.update(5, {
        first_name: 'Ana María',
        last_name: 'Pérez',
        second_last_name: ' ',
        email: 'NUEVO@correo.com',
        phone: '8711234567',
        password: 'OtraSegura1',
      });
      expect(r).toMatchObject({
        first_name: 'Ana María',
        email: 'nuevo@correo.com',
        second_last_name: null,
      });
      const guardado = usuarios.save!.mock.calls[0][0] as User;
      expect(await compare('OtraSegura1', guardado.password_hash)).toBe(true);
    });

    it('no permite tomar el correo de otro usuario', async () => {
      usuarios
        .findOne!.mockResolvedValueOnce(usuario())
        .mockResolvedValueOnce(usuario({ id: 9 }));
      await expect(
        service.update(5, { email: 'otro@correo.com' }),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('responde 404 si no existe', async () => {
      usuarios.findOne!.mockResolvedValue(null);
      await expect(service.update(5, { phone: '1' })).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('propaga errores de base distintos a unicidad', async () => {
      usuarios.findOne!.mockResolvedValue(usuario());
      usuarios.save!.mockRejectedValue(new Error('caída'));
      await expect(service.update(5, { phone: '1' })).rejects.toThrow('caída');
    });
  });

  describe('remove', () => {
    it('elimina al usuario', async () => {
      usuarios.findOne!.mockResolvedValue(usuario());
      await expect(service.remove(5)).resolves.toEqual({
        id: 5,
        deleted: true,
      });
    });

    it('responde 409 si tiene registros relacionados (llave foránea)', async () => {
      usuarios.findOne!.mockResolvedValue(usuario());
      usuarios.remove!.mockRejectedValue({ code: '23503' });
      await expect(service.remove(5)).rejects.toBeInstanceOf(ConflictException);
    });

    it('responde 404 si no existe', async () => {
      usuarios.findOne!.mockResolvedValue(null);
      await expect(service.remove(5)).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  it('updateSecurity actualiza solo los campos indicados', async () => {
    await service.updateSecurity(5, { mfa_enabled: true });
    expect(usuarios.update).toHaveBeenCalledWith(5, { mfa_enabled: true });
  });
});
