import { Logger, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import Stripe from 'stripe';
import { Order } from '../orders/entities/order.entity';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { STRIPE_CLIENT } from './payments.constants';

@Module({
  imports: [TypeOrmModule.forFeature([Order])],
  controllers: [PaymentsController],
  providers: [
    PaymentsService,
    {
      provide: STRIPE_CLIENT,
      inject: [ConfigService],
      useFactory: (config: ConfigService): Stripe | null => {
        const logger = new Logger('Stripe');
        const key = config.get<string>('STRIPE_SECRET_KEY')?.trim();
        if (!key) {
          logger.warn(
            'STRIPE_SECRET_KEY no configurada: pagos con tarjeta deshabilitados',
          );
          return null;
        }
        // El proyecto es un prototipo académico: solo se aceptan llaves de prueba.
        if (!key.startsWith('sk_test_')) {
          logger.error(
            'STRIPE_SECRET_KEY no es de prueba (sk_test_): pagos deshabilitados',
          );
          return null;
        }
        return new Stripe(key);
      },
    },
  ],
})
export class PaymentsModule {}
