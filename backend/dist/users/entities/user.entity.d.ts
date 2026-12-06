import { Role } from '../../roles/entities/role.entity';
import { CustomerAddress } from '../../customer_addresses/entities/customer_address.entity';
import { ProductFavorite } from '../../product_favorites/entities/product_favorite.entity';
import { Order } from '../../orders/entities/order.entity';
export declare class User {
    id: number;
    roleId: number;
    first_name: string;
    last_name: string;
    second_last_name: string | null;
    email: string;
    phone: string | null;
    password_hash: string;
    refresh_token_hash: string | null;
    role: Role;
    customer_addresses: CustomerAddress[];
    product_favorites: ProductFavorite[];
    orders: Order[];
    createdAt: Date;
    updatedAt: Date;
}
