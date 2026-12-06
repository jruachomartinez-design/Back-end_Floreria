import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { OrderConfirmationService } from './order-confirmation.service';
import { Order } from './entities/order.entity';
import { User } from '../users/entities/user.entity';
import { CustomerAddress } from '../customer_addresses/entities/customer_address.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, User, CustomerAddress])],
  controllers: [OrdersController],
  providers: [OrdersService, OrderConfirmationService],
})
export class OrdersModule {}
