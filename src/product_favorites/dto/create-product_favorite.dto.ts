import { IsPositive, IsInt, IsOptional } from 'class-validator';

export class CreateProductFavoriteDto {
  // Solo lo usa el administrador; para clientes se toma del token.
  @IsOptional()
  @IsInt()
  @IsPositive()
  userId?: number;

  @IsInt()
  @IsPositive()
  productId!: number;
}
