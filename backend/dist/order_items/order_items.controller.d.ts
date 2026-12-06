import { OrderItemsService } from './order_items.service';
import { CreateOrderItemDto } from './dto/create-order_item.dto';
import { UpdateOrderItemDto } from './dto/update-order_item.dto';
export declare class OrderItemsController {
    private readonly orderItemsService;
    constructor(orderItemsService: OrderItemsService);
    create(createOrderItemDto: CreateOrderItemDto): Promise<import("./entities/order_item.entity").OrderItem>;
    findAll(): Promise<import("./entities/order_item.entity").OrderItem[]>;
    findOne(id: number): Promise<import("./entities/order_item.entity").OrderItem>;
    update(id: number, updateOrderItemDto: UpdateOrderItemDto): Promise<import("./entities/order_item.entity").OrderItem>;
    remove(id: number): Promise<void>;
}
