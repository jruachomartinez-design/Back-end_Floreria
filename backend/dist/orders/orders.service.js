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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const user_entity_1 = require("../users/entities/user.entity");
const customer_address_entity_1 = require("../customer_addresses/entities/customer_address.entity");
const VALID_ORDER_STATUSES = ['reserved', 'paid', 'fulfilled'];
let OrdersService = class OrdersService {
    orderRepository;
    userRepository;
    customerAddressRepository;
    constructor(orderRepository, userRepository, customerAddressRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.customerAddressRepository = customerAddressRepository;
    }
    async create(createOrderDto) {
        const { userId, customerAddressId, status, ...rest } = createOrderDto;
        if (status &&
            !VALID_ORDER_STATUSES.includes(status)) {
            throw new common_1.BadRequestException(`Invalid status. Allowed values: ${VALID_ORDER_STATUSES.join(', ')}`);
        }
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new common_1.NotFoundException(`User with id ${userId} not found`);
        }
        if (customerAddressId !== undefined && customerAddressId !== null) {
            const customerAddress = await this.customerAddressRepository.findOne({
                where: { id: customerAddressId },
                relations: { user: true },
            });
            if (!customerAddress) {
                throw new common_1.NotFoundException(`CustomerAddress with id ${customerAddressId} not found`);
            }
            if (customerAddress.user?.id !== userId) {
                throw new common_1.BadRequestException(`CustomerAddress ${customerAddressId} does not belong to user ${userId}`);
            }
        }
        const order = this.orderRepository.create({
            ...rest,
            status: status ?? 'reserved',
            userId,
            customerAddressId: customerAddressId ?? null,
        });
        return this.orderRepository.save(order);
    }
    async findAll() {
        return this.orderRepository.find({
            relations: {
                user: true,
                customer_address: true,
                order_items: true,
            },
            order: { id: 'ASC' },
        });
    }
    async findByUser(userId) {
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new common_1.NotFoundException(`User with id ${userId} not found`);
        }
        return this.orderRepository.find({
            where: { userId },
            relations: {
                customer_address: true,
                order_items: true,
            },
            order: { id: 'DESC' },
        });
    }
    async findOne(id) {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: {
                user: true,
                customer_address: true,
                order_items: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException(`Order with id ${id} not found`);
        }
        return order;
    }
    async update(id, updateOrderDto) {
        const existing = await this.findOne(id);
        const { userId, customerAddressId, status, ...rest } = updateOrderDto;
        if (status !== undefined &&
            !VALID_ORDER_STATUSES.includes(status)) {
            throw new common_1.BadRequestException(`Invalid status. Allowed values: ${VALID_ORDER_STATUSES.join(', ')}`);
        }
        const targetUserId = userId ?? existing.userId;
        if (userId !== undefined) {
            const user = await this.userRepository.findOneBy({ id: userId });
            if (!user) {
                throw new common_1.NotFoundException(`User with id ${userId} not found`);
            }
        }
        if (customerAddressId !== undefined && customerAddressId !== null) {
            const customerAddress = await this.customerAddressRepository.findOne({
                where: { id: customerAddressId },
                relations: { user: true },
            });
            if (!customerAddress) {
                throw new common_1.NotFoundException(`CustomerAddress with id ${customerAddressId} not found`);
            }
            if (customerAddress.user?.id !== targetUserId) {
                throw new common_1.BadRequestException(`CustomerAddress ${customerAddressId} does not belong to user ${targetUserId}`);
            }
        }
        const order = await this.orderRepository.preload({
            id,
            ...rest,
            ...(status !== undefined && { status }),
            ...(userId !== undefined && { userId }),
            ...(customerAddressId !== undefined && { customerAddressId }),
        });
        if (!order) {
            throw new common_1.NotFoundException(`Order with id ${id} not found`);
        }
        return this.orderRepository.save(order);
    }
    async remove(id) {
        const order = await this.findOne(id);
        await this.orderRepository.remove(order);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(customer_address_entity_1.CustomerAddress)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrdersService);
//# sourceMappingURL=orders.service.js.map