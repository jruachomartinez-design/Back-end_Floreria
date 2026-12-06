import { IsJWT, IsString, Matches } from 'class-validator';

export class MfaCodeDto {
  @IsString()
  @Matches(/^\d{6}$/, { message: 'code must be a 6-digit number' })
  code!: string;
}

export class MfaLoginDto extends MfaCodeDto {
  @IsJWT()
  mfa_token!: string;
}
