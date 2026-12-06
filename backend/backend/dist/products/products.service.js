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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./entities/product.entity");
const category_entity_1 = require("../categories/entities/category.entity");
let ProductsService = class ProductsService {
    productRepository;
    categoryRepository;
    constructor(productRepository, categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }
    async create(createProductDto) {
        const { categoryId, price, stock, image_url, description, is_active, ...rest } = createProductDto;
        const category = await this.categoryRepository.findOneBy({ id: categoryId });
        if (!category) {
            throw new common_1.NotFoundException(`Category with id ${categoryId} not found`);
        }
        const product = this.productRepository.create({
            ...rest,
            description: description ?? null,
            image_url: image_url ?? null,
            price: price.toFixed(2),
            stock,
            is_active: is_active ?? true,
            categoryId,
        });
        const saved = await this.productRepository.save(product);
        return this.findOne(saved.id, true);
    }
    async findAll(query) {
        const { search, categoryId, minPrice, maxPrice, inStock, includeInactive = false, sortBy = 'id', order = 'ASC', } = query;
        if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
            throw new common_1.BadRequestException('minPrice cannot be greater than maxPrice');
        }
        const qb = this.productRepository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.category', 'category');
        if (!includeInactive) {
            qb.andWhere('product.is_active = :isActive', { isActive: true });
        }
        if (search?.trim()) {
            qb.andWhere('(product.name ILIKE :search OR product.description ILIKE :search)', { search: `%${search.trim()}%` });
        }
        if (categoryId !== undefined) {
            qb.andWhere('product.categoryId = :categoryId', { categoryId });
        }
        if (minPrice !== undefined) {
            qb.andWhere('product.price >= :minPrice', { minPrice });
        }
        if (maxPrice !== undefined) {
            qb.andWhere('product.price <= :maxPrice', { maxPrice });
        }
        if (inStock !== undefined) {
            if (inStock) {
                qb.andWhere('product.stock > 0');
            }
            else {
                qb.andWhere('product.stock = 0');
            }
        }
        qb.orderBy(`product.${sortBy}`, order);
        return qb.getMany();
    }
    async findOne(id, includeInactive = false) {
        const product = await this.productRepository.findOne({
            where: includeInactive ? { id } : { id, is_active: true },
            relations: { category: true },
        });
        if (!product) {
            throw new common_1.NotFoundException(`Product with id ${id} not found`);
        }
        return product;
    }
    async update(id, updateProductDto) {
        const { categoryId, price, stock, image_url, ...rest } = updateProductDto;
        if (categoryId !== undefined) {
            const category = await this.categoryRepository.findOneBy({ id: categoryId });
            if (!category) {
                throw new common_1.NotFoundException(`Category with id ${categoryId} not found`);
            }
        }
        const product = await this.productRepository.preload({
            id,
            ...rest,
            ...(categoryId !== undefined && { categoryId }),
            ...(image_url !== undefined && { image_url }),
            ...(price !== undefined && { price: price.toFixed(2) }),
            ...(stock !== undefined && { stock }),
        });
        if (!product) {
            throw new common_1.NotFoundException(`Product with id ${id} not found`);
        }
        await this.productRepository.save(product);
        return this.findOne(id, true);
    }
    async updateAvailability(id, dto) {
        if (dto.is_active === undefined && dto.stock === undefined) {
            throw new common_1.BadRequestException('Provide at least is_active or stock to update availability');
        }
        const product = await this.findOne(id, true);
        if (dto.stock !== undefined) {
            product.stock = dto.stock;
        }
        if (dto.is_active !== undefined) {
            product.is_active = dto.is_active;
        }
        await this.productRepository.save(product);
        return this.findOne(id, true);
    }
    async softRemove(id) {
        const product = await this.findOne(id, true);
        if (!product.is_active) {
            return;
        }
        product.is_active = false;
        await this.productRepository.save(product);
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(1, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ProductsService);
//# sourceMappingURL=products.service.js.map