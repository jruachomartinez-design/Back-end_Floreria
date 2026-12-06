import {
  IsEmail,
  IsHexadecimal,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';
import { IsStrongPassword } from './password-policy.decorator';

export class ForgotPasswordDto {
  @IsEmail()
  @MaxLength(100)
  email!: string;
}

export class ResetPasswordDto extends ForgotPasswordDto {
  @IsHexadecimal()
  @Length(64, 64)
  token!: string;

  @IsStrongPassword()
  new_password!: string;
}

export class ResetWithAnswerDto extends ForgotPasswordDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  answer!: string;

  @IsStrongPassword()
  new_password!: string;
}

export class SetSecurityQuestionDto {
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  question!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(100)
  answer!: string;

  @IsString()
  @MaxLength(72)
  current_password!: string;
}
