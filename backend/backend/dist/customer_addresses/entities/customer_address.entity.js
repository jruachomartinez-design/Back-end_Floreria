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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerAddress = void 0;
const typeorm_1 = require("typeorm");
const address_entity_1 = require("../../addresses/entities/address.entity");
const user_entity_1 = require("../../users/entities/user.entity");
const order_entity_1 = require("../../orders/entities/order.entity");
let CustomerAddress = class CustomerAddress {
    id;
    userId;
    addressId;
    user;
    address;
    orders;
    createdAt;
    updatedAt;
};
exports.CustomerAddress = CustomerAddress;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('identity', {
        generatedIdentity: 'ALWAYS',
        primaryKeyConstraintName: 'customer_addresses_pkey',
    }),
    __metadata("design:type", Number)
], CustomerAddress.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', type: 'integer' }),
    __metadata("design:type", Number)
], CustomerAddress.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'address_id', type: 'integer' }),
    __metadata("design:type", Number)
], CustomerAddress.prototype, "addressId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.customer_addresses, {
        nullable: false,
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'user_id',
        foreignKeyConstraintName: 'fk_customer_addresses_user',
    }),
    __metadata("design:type", user_entity_1.User)
], CustomerAddress.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => address_entity_1.Address, (address) => address.customer_addresses, {
        nullable: false,
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'address_id',
        foreignKeyConstraintName: 'fk_customer_addresses_address',
    }),
    __metadata("design:type", address_entity_1.Address)
], CustomerAddress.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_entity_1.Order, (order) => order.customer_address),
    __metadata("design:type", Array)
], CustomerAddress.prototype, "orders", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at', type: 'timestamptz' }),
    __metadata("design:type", Date)
], CustomerAddress.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at', type: 'timestamptz' }),
    __metadata("design:type", Date)
], CustomerAddress.prototype, "updatedAt", void 0);
exports.CustomerAddress = CustomerAddress = __decorate([
    (0, typeorm_1.Entity)('customer_addresses'),
    (0, typeorm_1.Unique)('uq_customer_addresses_pair', ['userId', 'addressId']),
    (0, typeorm_1.Index)('idx_customer_addresses_address_id', ['addressId'])
], CustomerAddress);
//# sourceMappingURL=customer_address.entity.js.map