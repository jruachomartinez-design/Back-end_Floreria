import { IsInt, IsPositive, IsNumber, Min, IsOptional } from 'class-validator';

export class CreateOrderItemDto {
  @IsInt()
  @IsPositive()
  quantity!: number;

  // Opcional: para clientes se ignora y se usa el precio del producto.
  @IsOptional()
  @IsNumber()
  @Min(0)
  unit_price?: number;

  @IsInt()
  @IsPositive()
  orderId!: number;

  @IsInt()
  @IsPositive()
  productId!: number;
}
