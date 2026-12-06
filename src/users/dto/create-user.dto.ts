import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';
import { IsStrongPassword } from '../../auth/dto/password-policy.decorator';
import { IsMxPhone } from './phone.decorator';

export class CreateUserDto {
  @IsString()
  @MaxLength(50)
  first_name!: string;

  @IsString()
  @MaxLength(50)
  last_name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  second_last_name?: string;

  @IsEmail()
  @MaxLength(100)
  email!: string;

  @IsMxPhone()
  phone?: string;

  @IsStrongPassword()
  password!: string;
}
