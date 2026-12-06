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
exports.ProductFavoritesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_favorite_entity_1 = require("./entities/product_favorite.entity");
const user_entity_1 = require("../users/entities/user.entity");
const product_entity_1 = require("../products/entities/product.entity");
let ProductFavoritesService = class ProductFavoritesService {
    productFavoriteRepository;
    userRepository;
    productRepository;
    constructor(productFavoriteRepository, userRepository, productRepository) {
        this.productFavoriteRepository = productFavoriteRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }
    async create(createProductFavoriteDto) {
        const { userId, productId } = createProductFavoriteDto;
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new common_1.NotFoundException(`User with id ${userId} not found`);
        }
        const product = await this.productRepository.findOneBy({ id: productId });
        if (!product) {
            throw new common_1.NotFoundException(`Product with id ${productId} not found`);
        }
        const existingFavorite = await this.productFavoriteRepository.findOneBy({
            userId,
            productId,
        });
        if (existingFavorite) {
            throw new common_1.ConflictException(`Product ${productId} is already in favorites for user ${userId}`);
        }
        const favorite = this.productFavoriteRepository.create({
            userId,
            productId,
        });
        return this.productFavoriteRepository.save(favorite);
    }
    async findAll() {
        return this.productFavoriteRepository.find({
            relations: {
                user: true,
                product: true,
            },
            order: { id: 'ASC' },
        });
    }
    async findByUser(userId) {
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new common_1.NotFoundException(`User with id ${userId} not found`);
        }
        return this.productFavoriteRepository.find({
            where: { userId },
            relations: { product: true },
            order: { id: 'ASC' },
        });
    }
    async findOne(id) {
        const favorite = await this.productFavoriteRepository.findOne({
            where: { id },
            relations: {
                user: true,
                product: true,
            },
        });
        if (!favorite) {
            throw new common_1.NotFoundException(`ProductFavorite with id ${id} not found`);
        }
        return favorite;
    }
    async update(id, updateProductFavoriteDto) {
        const existing = await this.findOne(id);
        const nextUserId = updateProductFavoriteDto.userId ?? existing.userId;
        const nextProductId = updateProductFavoriteDto.productId ?? existing.productId;
        if (updateProductFavoriteDto.userId !== undefined) {
            const user = await this.userRepository.findOneBy({ id: nextUserId });
            if (!user) {
                throw new common_1.NotFoundException(`User with id ${nextUserId} not found`);
            }
        }
        if (updateProductFavoriteDto.productId !== undefined) {
            const product = await this.productRepository.findOneBy({
                id: nextProductId,
            });
            if (!product) {
                throw new common_1.NotFoundException(`Product with id ${nextProductId} not found`);
            }
        }
        if (nextUserId !== existing.userId || nextProductId !== existing.productId) {
            const duplicatePair = await this.productFavoriteRepository.findOneBy({
                userId: nextUserId,
                productId: nextProductId,
            });
            if (duplicatePair) {
                throw new common_1.ConflictException(`Product ${nextProductId} is already in favorites for user ${nextUserId}`);
            }
        }
        const favorite = await this.productFavoriteRepository.preload({
            id,
            userId: nextUserId,
            productId: nextProductId,
        });
        if (!favorite) {
            throw new common_1.NotFoundException(`ProductFavorite with id ${id} not found`);
        }
        return this.productFavoriteRepository.save(favorite);
    }
    async remove(id) {
        const favorite = await this.findOne(id);
        await this.productFavoriteRepository.remove(favorite);
    }
};
exports.ProductFavoritesService = ProductFavoritesService;
exports.ProductFavoritesService = ProductFavoritesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_favorite_entity_1.ProductFavorite)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ProductFavoritesService);
//# sourceMappingURL=product_favorites.service.js.map