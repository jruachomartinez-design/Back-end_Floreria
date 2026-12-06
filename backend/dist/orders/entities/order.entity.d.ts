import { User } from '../../../backend/dist/users/entities/user.entity';
import { CustomerAddress } from '../../customer_addresses/entities/customer_address.entity';
import { OrderItem } from '../../order_items/entities/order_item.entity';
export declare class Order {
    id: number;
    userId: number;
    customerAddressId: number | null;
    order_date: Date;
    status: string;
    delivery_street: string;
    delivery_number: string;
    delivery_neighborhood: string;
    delivery_city: string;
    user: User;
    customer_address: CustomerAddress | null;
    order_items: OrderItem[];
    createdAt: Date;
    updatedAt: Date;
}
