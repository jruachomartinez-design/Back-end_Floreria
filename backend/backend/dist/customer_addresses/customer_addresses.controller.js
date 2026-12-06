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
exports.CustomerAddressesController = void 0;
const common_1 = require("@nestjs/common");
const customer_addresses_service_1 = require("./customer_addresses.service");
const create_customer_address_dto_1 = require("./dto/create-customer_address.dto");
const update_customer_address_dto_1 = require("./dto/update-customer_address.dto");
let CustomerAddressesController = class CustomerAddressesController {
    customerAddressesService;
    constructor(customerAddressesService) {
        this.customerAddressesService = customerAddressesService;
    }
    create(createCustomerAddressDto) {
        return this.customerAddressesService.create(createCustomerAddressDto);
    }
    findAll() {
        return this.customerAddressesService.findAll();
    }
    findOne(id) {
        return this.customerAddressesService.findOne(id);
    }
    update(id, updateCustomerAddressDto) {
        return this.customerAddressesService.update(+id, updateCustomerAddressDto);
    }
    remove(id) {
        return this.customerAddressesService.remove(+id);
    }
};
exports.CustomerAddressesController = CustomerAddressesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_customer_address_dto_1.CreateCustomerAddressDto]),
    __metadata("design:returntype", void 0)
], CustomerAddressesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CustomerAddressesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CustomerAddressesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_customer_address_dto_1.UpdateCustomerAddressDto]),
    __metadata("design:returntype", void 0)
], CustomerAddressesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CustomerAddressesController.prototype, "remove", null);
exports.CustomerAddressesController = CustomerAddressesController = __decorate([
    (0, common_1.Controller)('customer-addresses'),
    __metadata("design:paramtypes", [customer_addresses_service_1.CustomerAddressesService])
], CustomerAddressesController);
//# sourceMappingURL=customer_addresses.controller.js.map