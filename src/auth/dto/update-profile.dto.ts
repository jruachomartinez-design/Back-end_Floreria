import {
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { IsStrongPassword } from './password-policy.decorator';
import { IsMxPhone } from '../../users/dto/phone.decorator';

/**
 * Edición del perfil propio (RF-USER-12) y cambio de contraseña (RF-USER-14).
 * Cualquier cambio exige la contraseña actual.
 */
export class UpdateProfileDto {
  @IsString()
  @MinLength(1)
  @MaxLength(72)
  current_password!: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  first_name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  last_name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  second_last_name?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;

  @IsMxPhone()
  phone?: string;

  @IsOptional()
  @IsStrongPassword()
  new_password?: string;
}
