import { Order } from '../../orders/entities/order.entity';
import { Product } from '../../../backend/dist/products/entities/product.entity';
export declare class OrderItem {
    id: number;
    orderId: number;
    productId: number;
    quantity: number;
    unit_price: string;
    subtotal: string | null;
    order: Order;
    product: Product;
    createdAt: Date;
    updatedAt: Date;
}
