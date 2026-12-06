import { applyDecorators } from '@nestjs/common';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

/**
 * Política de contraseñas (OWASP ASVS 2.1): 8 a 72 caracteres (límite de bcrypt),
 * con al menos una mayúscula y un número.
 */
export const IsStrongPassword = () =>
  applyDecorators(
    IsString(),
    MinLength(8),
    MaxLength(72),
    Matches(/^(?=.*[A-Z])(?=.*\d).+$/, {
      message:
        'password must contain at least one uppercase letter and one number',
    }),
  );
