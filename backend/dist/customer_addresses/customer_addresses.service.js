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
exports.CustomerAddressesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const customer_address_entity_1 = require("./entities/customer_address.entity");
const user_entity_1 = require("../users/entities/user.entity");
const address_entity_1 = require("../addresses/entities/address.entity");
let CustomerAddressesService = class CustomerAddressesService {
    customerAddressRepository;
    userRepository;
    addressRepository;
    constructor(customerAddressRepository, userRepository, addressRepository) {
        this.customerAddressRepository = customerAddressRepository;
        this.userRepository = userRepository;
        this.addressRepository = addressRepository;
    }
    async create(createCustomerAddressDto) {
        const { userId, addressId } = createCustomerAddressDto;
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new common_1.NotFoundException(`User with id ${userId} not found`);
        }
        const address = await this.addressRepository.findOneBy({ id: addressId });
        if (!address) {
            throw new common_1.NotFoundException(`Address with id ${addressId} not found`);
        }
        const existingRelation = await this.customerAddressRepository.findOne({
            where: {
                user: { id: userId },
                address: { id: addressId },
            },
        });
        if (existingRelation) {
            throw new common_1.ConflictException(`Customer ${userId} already has address ${addressId} assigned`);
        }
        const customerAddress = this.customerAddressRepository.create({
            user,
            address,
        });
        return this.customerAddressRepository.save(customerAddress);
    }
    async findAll() {
        return this.customerAddressRepository.find({
            relations: {
                user: true,
                address: true,
            },
            order: { id: 'ASC' },
        });
    }
    async findOne(id) {
        const customerAddress = await this.customerAddressRepository.findOne({
            where: { id },
            relations: {
                user: true,
                address: true,
            },
        });
        if (!customerAddress) {
            throw new common_1.NotFoundException(`CustomerAddress with id ${id} not found`);
        }
        return customerAddress;
    }
    async update(id, updateCustomerAddressDto) {
        const customerAddress = await this.findOne(id);
        if (updateCustomerAddressDto.userId !== undefined) {
            const user = await this.userRepository.findOneBy({
                id: updateCustomerAddressDto.userId,
            });
            if (!user) {
                throw new common_1.NotFoundException(`User with id ${updateCustomerAddressDto.userId} not found`);
            }
            customerAddress.user = user;
        }
        if (updateCustomerAddressDto.addressId !== undefined) {
            const address = await this.addressRepository.findOneBy({
                id: updateCustomerAddressDto.addressId,
            });
            if (!address) {
                throw new common_1.NotFoundException(`Address with id ${updateCustomerAddressDto.addressId} not found`);
            }
            customerAddress.address = address;
        }
        return this.customerAddressRepository.save(customerAddress);
    }
    async remove(id) {
        const customerAddress = await this.findOne(id);
        await this.customerAddressRepository.remove(customerAddress);
    }
};
exports.CustomerAddressesService = CustomerAddressesService;
exports.CustomerAddressesService = CustomerAddressesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(customer_address_entity_1.CustomerAddress)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(address_entity_1.Address)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], CustomerAddressesService);
//# sourceMappingURL=customer_addresses.service.js.map