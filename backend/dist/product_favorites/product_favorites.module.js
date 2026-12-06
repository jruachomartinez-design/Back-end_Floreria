"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductFavoritesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_favorites_service_1 = require("./product_favorites.service");
const product_favorites_controller_1 = require("./product_favorites.controller");
const product_favorite_entity_1 = require("./entities/product_favorite.entity");
const user_entity_1 = require("../users/entities/user.entity");
const product_entity_1 = require("../products/entities/product.entity");
let ProductFavoritesModule = class ProductFavoritesModule {
};
exports.ProductFavoritesModule = ProductFavoritesModule;
exports.ProductFavoritesModule = ProductFavoritesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([product_favorite_entity_1.ProductFavorite, user_entity_1.User, product_entity_1.Product])],
        controllers: [product_favorites_controller_1.ProductFavoritesController],
        providers: [product_favorites_service_1.ProductFavoritesService],
        exports: [product_favorites_service_1.ProductFavoritesService],
    })
], ProductFavoritesModule);
//# sourceMappingURL=product_favorites.module.js.map