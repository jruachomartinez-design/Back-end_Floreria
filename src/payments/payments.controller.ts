import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthUser } from '../auth/current-user.decorator';
import { CurrentUser } from '../auth/current-user.decorator';
import { ConfirmPaymentDto, CreatePaymentIntentDto } from './dto/payment.dto';
import { PaymentsService } from './payments.service';

const PAYMENT_LIMIT = { default: { limit: 10, ttl: 60_000 } };

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  /** Prepara el cobro con tarjeta de un pedido propio en estado «apartado». */
  @Post('intent')
  @Throttle(PAYMENT_LIMIT)
  createIntent(
    @Body() dto: CreatePaymentIntentDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.payments.createIntent(dto, user);
  }

  /** Confirma con Stripe que el cobro se realizó y marca el pedido como pagado. */
  @Post('confirm')
  @HttpCode(HttpStatus.OK)
  @Throttle(PAYMENT_LIMIT)
  confirm(@Body() dto: ConfirmPaymentDto, @CurrentUser() user: AuthUser) {
    return this.payments.confirm(dto, user);
  }
}
