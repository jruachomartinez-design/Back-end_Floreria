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
exports.ProductFavorite = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../users/entities/user.entity");
const product_entity_1 = require("../../products/entities/product.entity");
let ProductFavorite = class ProductFavorite {
    id;
    userId;
    productId;
    user;
    product;
    createdAt;
    updatedAt;
};
exports.ProductFavorite = ProductFavorite;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('identity', {
        generatedIdentity: 'ALWAYS',
        primaryKeyConstraintName: 'product_favorites_pkey',
    }),
    __metadata("design:type", Number)
], ProductFavorite.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', type: 'integer' }),
    __metadata("design:type", Number)
], ProductFavorite.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'product_id', type: 'integer' }),
    __metadata("design:type", Number)
], ProductFavorite.prototype, "productId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.product_favorites, {
        nullable: false,
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'user_id',
        foreignKeyConstraintName: 'fk_product_favorites_user',
    }),
    __metadata("design:type", user_entity_1.User)
], ProductFavorite.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => product_entity_1.Product, (product) => product.product_favorites, {
        nullable: false,
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'product_id',
        foreignKeyConstraintName: 'fk_product_favorites_product',
    }),
    __metadata("design:type", product_entity_1.Product)
], ProductFavorite.prototype, "product", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at', type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProductFavorite.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at', type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProductFavorite.prototype, "updatedAt", void 0);
exports.ProductFavorite = ProductFavorite = __decorate([
    (0, typeorm_1.Entity)('product_favorites'),
    (0, typeorm_1.Unique)('uq_product_favorites_pair', ['userId', 'productId']),
    (0, typeorm_1.Index)('idx_product_favorites_product_id', ['productId'])
], ProductFavorite);
//# sourceMappingURL=product_favorite.entity.js.map