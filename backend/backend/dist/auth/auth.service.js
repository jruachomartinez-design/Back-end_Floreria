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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcryptjs_1 = require("bcryptjs");
const users_service_1 = require("../users/users.service");
const crypto_1 = require("crypto");
let AuthService = class AuthService {
    usersService;
    jwtService;
    configService;
    constructor(usersService, jwtService, configService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    hashToken(token) {
        return (0, crypto_1.createHash)('sha256').update(token).digest('hex');
    }
    async signup(dto) {
        const user = await this.usersService.register(dto);
        return this.createSession(user, 'customer');
    }
    async login(dto) {
        const user = await this.usersService.findByEmailWithRole(dto.email);
        if (!user || !(await (0, bcryptjs_1.compare)(dto.password, user.password_hash))) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        return this.createSession(user, user.role.name);
    }
    async refreshTokens(refreshToken) {
        try {
            const payload = await this.jwtService.verifyAsync(refreshToken, {
                secret: this.configService.getOrThrow('JWT_REFRESH_SECRET'),
            });
            const user = await this.usersService.findByIdWithRole(payload.sub);
            if (!user || !user.refresh_token_hash) {
                throw new common_1.ForbiddenException('Access denied');
            }
            const incomingHash = this.hashToken(refreshToken);
            if (incomingHash !== user.refresh_token_hash) {
                throw new common_1.ForbiddenException('Invalid refresh token');
            }
            return this.createSession(user, user.role.name);
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid or expired refresh token');
        }
    }
    async logout(userId) {
        await this.usersService.updateRefreshTokenHash(userId, null);
        return { message: 'Logged out successfully' };
    }
    async createSession(user, role) {
        const payload = { sub: user.id, role };
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.getOrThrow('JWT_SECRET'),
                expiresIn: this.configService.get('JWT_EXPIRES_IN', '15m'),
            }),
            this.jwtService.signAsync({ ...payload, jti: (0, crypto_1.randomUUID)() }, {
                secret: this.configService.getOrThrow('JWT_REFRESH_SECRET'),
                expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '7d'),
            }),
        ]);
        const refreshTokenHash = this.hashToken(refreshToken);
        await this.usersService.updateRefreshTokenHash(user.id, refreshTokenHash);
        return {
            access_token: accessToken,
            refresh_token: refreshToken,
            token_type: 'Bearer',
            user: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                second_last_name: user.second_last_name,
                email: user.email,
                phone: user.phone,
                role,
            },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map