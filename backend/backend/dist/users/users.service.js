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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcryptjs_1 = require("bcryptjs");
const user_entity_1 = require("./entities/user.entity");
const role_entity_1 = require("../roles/entities/role.entity");
let UsersService = class UsersService {
    users;
    roles;
    constructor(users, roles) {
        this.users = users;
        this.roles = roles;
    }
    create(createUserDto) {
        return this.register(createUserDto).then((user) => this.toResponse(user));
    }
    async register(dto) {
        const email = dto.email.trim().toLowerCase();
        const existing = await this.users.findOne({ where: { email } });
        if (existing)
            throw new common_1.ConflictException('Email is already registered');
        const role = await this.roles.findOne({ where: { name: 'customer' } });
        if (!role)
            throw new common_1.InternalServerErrorException('Customer role is not configured');
        const user = this.users.create({
            roleId: role.id,
            role,
            first_name: this.requiredText(dto.first_name, 'first_name'),
            last_name: this.requiredText(dto.last_name, 'last_name'),
            second_last_name: dto.second_last_name?.trim() || null,
            email,
            phone: dto.phone?.trim() || null,
            password_hash: await (0, bcryptjs_1.hash)(dto.password, 12),
        });
        try {
            return await this.users.save(user);
        }
        catch (error) {
            if (this.databaseErrorCode(error) === '23505') {
                throw new common_1.ConflictException('Email is already registered');
            }
            throw error;
        }
    }
    findByEmailWithRole(email) {
        return this.users.findOne({
            where: { email: email.trim().toLowerCase() },
            relations: { role: true },
        });
    }
    findByIdWithRole(id) {
        return this.users.findOne({
            where: { id },
            relations: { role: true },
        });
    }
    async findAll() {
        const users = await this.users.find({
            relations: { role: true },
            order: { id: 'ASC' },
        });
        return users.map((user) => this.toResponse(user));
    }
    async findOne(id) {
        const user = await this.users.findOne({
            where: { id },
            relations: { role: true },
        });
        if (!user)
            throw new common_1.NotFoundException(`User ${id} was not found`);
        return this.toResponse(user);
    }
    async update(id, dto) {
        if (!Object.values(dto).some((value) => value !== undefined)) {
            throw new common_1.BadRequestException('At least one field must be provided');
        }
        const user = await this.users.findOne({
            where: { id },
            relations: { role: true },
        });
        if (!user)
            throw new common_1.NotFoundException(`User ${id} was not found`);
        if (dto.first_name !== undefined) {
            user.first_name = this.requiredText(dto.first_name, 'first_name');
        }
        if (dto.last_name !== undefined) {
            user.last_name = this.requiredText(dto.last_name, 'last_name');
        }
        if (dto.second_last_name !== undefined) {
            user.second_last_name = dto.second_last_name?.trim() || null;
        }
        if (dto.email !== undefined) {
            const email = dto.email.trim().toLowerCase();
            const existing = await this.users.findOne({ where: { email } });
            if (existing && existing.id !== id) {
                throw new common_1.ConflictException('Email is already registered');
            }
            user.email = email;
        }
        if (dto.phone !== undefined) {
            user.phone = dto.phone?.trim() || null;
        }
        if (dto.password !== undefined) {
            user.password_hash = await (0, bcryptjs_1.hash)(dto.password, 12);
        }
        try {
            return this.toResponse(await this.users.save(user));
        }
        catch (error) {
            if (this.databaseErrorCode(error) === '23505') {
                throw new common_1.ConflictException('Email is already registered');
            }
            throw error;
        }
    }
    async remove(id) {
        const user = await this.users.findOne({ where: { id } });
        if (!user)
            throw new common_1.NotFoundException(`User ${id} was not found`);
        try {
            await this.users.remove(user);
        }
        catch (error) {
            if (this.databaseErrorCode(error) === '23503') {
                throw new common_1.ConflictException('User cannot be deleted because it has related records');
            }
            throw error;
        }
        return { id, deleted: true };
    }
    async updateRefreshTokenHash(userId, hash) {
        await this.users.update(userId, { refresh_token_hash: hash });
    }
    requiredText(value, field) {
        if (typeof value !== 'string') {
            throw new common_1.BadRequestException(`${field} must be a string`);
        }
        const trimmed = value.trim();
        if (!trimmed)
            throw new common_1.BadRequestException(`${field} cannot be empty`);
        return trimmed;
    }
    databaseErrorCode(error) {
        if (typeof error !== 'object' || error === null)
            return undefined;
        const databaseError = error;
        return databaseError.code ?? databaseError.driverError?.code;
    }
    toResponse(user) {
        return {
            id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            second_last_name: user.second_last_name,
            email: user.email,
            phone: user.phone,
            role: user.role?.name,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map