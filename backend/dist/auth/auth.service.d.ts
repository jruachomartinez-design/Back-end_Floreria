import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../../backend/dist/users/dto/create-user.dto';
import { UsersService } from '../../backend/dist/users/users.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly configService;
    constructor(usersService: UsersService, jwtService: JwtService, configService: ConfigService);
    private hashToken;
    signup(dto: CreateUserDto): Promise<{
        access_token: string;
        refresh_token: string;
        token_type: string;
        user: {
            id: number;
            first_name: string;
            last_name: string;
            second_last_name: string | null;
            email: string;
            phone: string | null;
            role: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
        refresh_token: string;
        token_type: string;
        user: {
            id: number;
            first_name: string;
            last_name: string;
            second_last_name: string | null;
            email: string;
            phone: string | null;
            role: string;
        };
    }>;
    refreshTokens(refreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
        token_type: string;
        user: {
            id: number;
            first_name: string;
            last_name: string;
            second_last_name: string | null;
            email: string;
            phone: string | null;
            role: string;
        };
    }>;
    logout(userId: number): Promise<{
        message: string;
    }>;
    private createSession;
}
