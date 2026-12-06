"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const database_config_1 = require("./database/database.config");
const roles_module_1 = require("./roles/roles.module");
const users_module_1 = require("./users/users.module");
const addresses_module_1 = require("./addresses/addresses.module");
const customer_addresses_module_1 = require("./customer_addresses/customer_addresses.module");
const categories_module_1 = require("./categories/categories.module");
const products_module_1 = require("./products/products.module");
const product_favorites_module_1 = require("./product_favorites/product_favorites.module");
const orders_module_1 = require("./orders/orders.module");
const order_items_module_1 = require("./order_items/order_items.module");
const auth_module_1 = require("./auth/auth.module");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: () => (0, database_config_1.getDatabaseOptions)(),
            }),
            roles_module_1.RolesModule,
            users_module_1.UsersModule,
            addresses_module_1.AddressesModule,
            customer_addresses_module_1.CustomerAddressesModule,
            categories_module_1.CategoriesModule,
            products_module_1.ProductsModule,
            product_favorites_module_1.ProductFavoritesModule,
            orders_module_1.OrdersModule,
            order_items_module_1.OrderItemsModule,
            auth_module_1.AuthModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map