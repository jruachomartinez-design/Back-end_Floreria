import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsOptional, IsString, Matches } from 'class-validator';

/**
 * Teléfono de México: exactamente 10 dígitos (lada + número).
 * Se ignoran espacios, guiones, puntos y paréntesis, y una cadena vacía borra
 * el teléfono registrado.
 */
export function IsMxPhone() {
  return applyDecorators(
    IsOptional(),
    Transform(({ value }: { value: unknown }) =>
      typeof value === 'string' ? value.replace(/[\s\-.()]/g, '') : value,
    ),
    IsString(),
    Matches(/^(\d{10})?$/, { message: 'phone must have exactly 10 digits' }),
  );
}
