"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerAddressesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const customer_addresses_service_1 = require("./customer_addresses.service");
const customer_addresses_controller_1 = require("./customer_addresses.controller");
const customer_address_entity_1 = require("./entities/customer_address.entity");
const address_entity_1 = require("../addresses/entities/address.entity");
const user_entity_1 = require("../users/entities/user.entity");
let CustomerAddressesModule = class CustomerAddressesModule {
};
exports.CustomerAddressesModule = CustomerAddressesModule;
exports.CustomerAddressesModule = CustomerAddressesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([customer_address_entity_1.CustomerAddress, user_entity_1.User, address_entity_1.Address])],
        controllers: [customer_addresses_controller_1.CustomerAddressesController],
        providers: [customer_addresses_service_1.CustomerAddressesService],
        exports: [customer_addresses_service_1.CustomerAddressesService],
    })
], CustomerAddressesModule);
//# sourceMappingURL=customer_addresses.module.js.map