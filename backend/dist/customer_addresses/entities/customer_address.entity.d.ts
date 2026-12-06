import { Address } from '../../addresses/entities/address.entity';
import { User } from '../../../backend/dist/users/entities/user.entity';
import { Order } from '../../orders/entities/order.entity';
export declare class CustomerAddress {
    id: number;
    userId: number;
    addressId: number;
    user: User;
    address: Address;
    orders: Order[];
    createdAt: Date;
    updatedAt: Date;
}
