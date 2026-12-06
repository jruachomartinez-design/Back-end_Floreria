import { DataSource, Repository } from 'typeorm';
import { OrderItem } from './entities/order_item.entity';
import { CreateOrderItemDto } from './dto/create-order_item.dto';
import { UpdateOrderItemDto } from './dto/update-order_item.dto';
export declare class OrderItemsService {
    private readonly orderItemRepository;
    private readonly dataSource;
    constructor(orderItemRepository: Repository<OrderItem>, dataSource: DataSource);
    create(createOrderItemDto: CreateOrderItemDto): Promise<OrderItem>;
    findAll(): Promise<OrderItem[]>;
    findByOrder(orderId: number): Promise<OrderItem[]>;
    findOne(id: number): Promise<OrderItem>;
    update(id: number, updateOrderItemDto: UpdateOrderItemDto): Promise<OrderItem>;
    remove(id: number): Promise<void>;
}
