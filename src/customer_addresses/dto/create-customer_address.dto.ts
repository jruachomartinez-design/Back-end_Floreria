import { IsInt, IsOptional, IsPositive } from 'class-validator';

export class CreateCustomerAddressDto {
  // Solo lo usa el administrador; para clientes se toma del token.
  @IsOptional()
  @IsInt()
  @IsPositive()
  userId?: number;

  @IsInt()
  @IsPositive()
  addressId!: number;
}
