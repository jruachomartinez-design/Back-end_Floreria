import { IsIn, IsInt, IsPositive, IsString, Matches } from 'class-validator';
import { DELIVERY_TYPES } from '../payments.constants';
import type { DeliveryType } from '../payments.constants';

export class CreatePaymentIntentDto {
  @IsInt()
  @IsPositive()
  orderId!: number;

  @IsIn(DELIVERY_TYPES)
  delivery_type!: DeliveryType;
}

export class ConfirmPaymentDto {
  @IsString()
  @Matches(/^pi_[A-Za-z0-9]+$/)
  payment_intent_id!: string;
}
