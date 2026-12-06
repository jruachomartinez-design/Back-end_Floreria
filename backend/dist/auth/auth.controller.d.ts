import { RefreshTokenDto } from './dto/refresh-token.dto';
import { CreateUserDto } from '../../backend/dist/users/dto/create-user.dto';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    refresh(dto: RefreshTokenDto): Promise<{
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
    logout(req: {
        user: {
            sub: number;
        };
    }): Promise<{
        message: string;
    }>;
}
