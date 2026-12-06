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
exports.ProductFavoritesController = void 0;
const common_1 = require("@nestjs/common");
const product_favorites_service_1 = require("./product_favorites.service");
const create_product_favorite_dto_1 = require("./dto/create-product_favorite.dto");
const update_product_favorite_dto_1 = require("./dto/update-product_favorite.dto");
let ProductFavoritesController = class ProductFavoritesController {
    productFavoritesService;
    constructor(productFavoritesService) {
        this.productFavoritesService = productFavoritesService;
    }
    create(createProductFavoriteDto) {
        return this.productFavoritesService.create(createProductFavoriteDto);
    }
    findAll() {
        return this.productFavoritesService.findAll();
    }
    findOne(id) {
        return this.productFavoritesService.findOne(+id);
    }
    update(id, updateProductFavoriteDto) {
        return this.productFavoritesService.update(+id, updateProductFavoriteDto);
    }
    remove(id) {
        return this.productFavoritesService.remove(+id);
    }
};
exports.ProductFavoritesController = ProductFavoritesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_favorite_dto_1.CreateProductFavoriteDto]),
    __metadata("design:returntype", void 0)
], ProductFavoritesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductFavoritesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductFavoritesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_favorite_dto_1.UpdateProductFavoriteDto]),
    __metadata("design:returntype", void 0)
], ProductFavoritesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductFavoritesController.prototype, "remove", null);
exports.ProductFavoritesController = ProductFavoritesController = __decorate([
    (0, common_1.Controller)('product-favorites'),
    __metadata("design:paramtypes", [product_favorites_service_1.ProductFavoritesService])
], ProductFavoritesController);
//# sourceMappingURL=product_favorites.controller.js.map