import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

const base = {
  first_name: 'Ana',
  last_name: 'López',
  email: 'ana@example.com',
  password: 'Segura123',
};

async function validar(phone?: string) {
  const dto = plainToInstance(CreateUserDto, { ...base, phone });
  const errores = await validate(dto);
  return { dto, phoneError: errores.some((e) => e.property === 'phone') };
}

describe('Teléfono (10 dígitos)', () => {
  it('acepta 10 dígitos', async () => {
    expect((await validar('8711234567')).phoneError).toBe(false);
  });

  it('ignora espacios y guiones', async () => {
    const { dto, phoneError } = await validar('871 123-4567');
    expect(phoneError).toBe(false);
    expect(dto.phone).toBe('8711234567');
  });

  it('es opcional', async () => {
    expect((await validar(undefined)).phoneError).toBe(false);
    expect((await validar('')).phoneError).toBe(false);
  });

  it.each(['87110834400', '871123456', '+528711234567', '87112345ab'])(
    'rechaza %s',
    async (phone) => {
      expect((await validar(phone)).phoneError).toBe(true);
    },
  );
});
