"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderItemsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_item_entity_1 = require("./entities/order_item.entity");
const order_entity_1 = require("../orders/entities/order.entity");
const product_entity_1 = require("../products/entities/product.entity");
let OrderItemsService = class OrderItemsService {
    orderItemRepository;
    dataSource;
    constructor(orderItemRepository, dataSource) {
        this.orderItemRepository = orderItemRepository;
        this.dataSource = dataSource;
    }
    async create(createOrderItemDto) {
        const { orderId, productId, quantity, unit_price } = createOrderItemDto;
        if (quantity <= 0) {
            throw new common_1.BadRequestException('Quantity must be greater than 0');
        }
        if (unit_price < 0) {
            throw new common_1.BadRequestException('Unit price must be greater than or equal to 0');
        }
        return this.dataSource.transaction(async (manager) => {
            const order = await manager.findOneBy(order_entity_1.Order, { id: orderId });
            if (!order) {
                throw new common_1.NotFoundException(`Order with id ${orderId} not found`);
            }
            const product = await manager.findOneBy(product_entity_1.Product, { id: productId });
            if (!product) {
                throw new common_1.NotFoundException(`Product with id ${productId} not found`);
            }
            if (!product.is_active) {
                throw new common_1.BadRequestException(`Product "${product.name}" is not active`);
            }
            const existingItem = await manager.findOneBy(order_item_entity_1.OrderItem, {
                orderId,
                productId,
            });
            if (existingItem) {
                throw new common_1.ConflictException(`Product ${productId} is already in order ${orderId}`);
            }
            if (product.stock < quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for "${product.name}". Available: ${product.stock}`);
            }
            product.stock -= quantity;
            await manager.save(product_entity_1.Product, product);
            const orderItem = manager.create(order_item_entity_1.OrderItem, {
                orderId,
                productId,
                quantity,
                unit_price: unit_price.toFixed(2),
            });
            return manager.save(order_item_entity_1.OrderItem, orderItem);
        });
    }
    async findAll() {
        return this.orderItemRepository.find({
            relations: {
                order: true,
                product: true,
            },
            order: { id: 'ASC' },
        });
    }
    async findByOrder(orderId) {
        return this.orderItemRepository.find({
            where: { orderId },
            relations: { product: true },
            order: { id: 'ASC' },
        });
    }
    async findOne(id) {
        const orderItem = await this.orderItemRepository.findOne({
            where: { id },
            relations: {
                order: true,
                product: true,
            },
        });
        if (!orderItem) {
            throw new common_1.NotFoundException(`OrderItem with id ${id} not found`);
        }
        return orderItem;
    }
    async update(id, updateOrderItemDto) {
        if (updateOrderItemDto.quantity !== undefined &&
            updateOrderItemDto.quantity <= 0) {
            throw new common_1.BadRequestException('Quantity must be greater than 0');
        }
        if (updateOrderItemDto.unit_price !== undefined &&
            updateOrderItemDto.unit_price < 0) {
            throw new common_1.BadRequestException('Unit price must be greater than or equal to 0');
        }
        return this.dataSource.transaction(async (manager) => {
            const existingItem = await manager.findOneBy(order_item_entity_1.OrderItem, { id });
            if (!existingItem) {
                throw new common_1.NotFoundException(`OrderItem with id ${id} not found`);
            }
            if (updateOrderItemDto.quantity !== undefined &&
                updateOrderItemDto.quantity !== existingItem.quantity) {
                const product = await manager.findOneBy(product_entity_1.Product, {
                    id: existingItem.productId,
                });
                if (!product) {
                    throw new common_1.NotFoundException(`Product with id ${existingItem.productId} not found`);
                }
                const diff = updateOrderItemDto.quantity - existingItem.quantity;
                if (diff > 0 && product.stock < diff) {
                    throw new common_1.BadRequestException(`Insufficient stock for "${product.name}". Available: ${product.stock}`);
                }
                product.stock -= diff;
                await manager.save(product_entity_1.Product, product);
                existingItem.quantity = updateOrderItemDto.quantity;
            }
            if (updateOrderItemDto.unit_price !== undefined) {
                existingItem.unit_price = updateOrderItemDto.unit_price.toFixed(2);
            }
            return manager.save(order_item_entity_1.OrderItem, existingItem);
        });
    }
    async remove(id) {
        await this.dataSource.transaction(async (manager) => {
            const existingItem = await manager.findOneBy(order_item_entity_1.OrderItem, { id });
            if (!existingItem) {
                throw new common_1.NotFoundException(`OrderItem with id ${id} not found`);
            }
            const product = await manager.findOneBy(product_entity_1.Product, {
                id: existingItem.productId,
            });
            if (product) {
                product.stock += existingItem.quantity;
                await manager.save(product_entity_1.Product, product);
            }
            await manager.remove(order_item_entity_1.OrderItem, existingItem);
        });
    }
};
exports.OrderItemsService = OrderItemsService;
exports.OrderItemsService = OrderItemsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], OrderItemsService);
//# sourceMappingURL=order_items.service.js.map