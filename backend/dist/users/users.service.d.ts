import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Role } from '../roles/entities/role.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private readonly users;
    private readonly roles;
    constructor(users: Repository<User>, roles: Repository<Role>);
    create(createUserDto: CreateUserDto): Promise<{
        id: number;
        first_name: string;
        last_name: string;
        second_last_name: string | null;
        email: string;
        phone: string | null;
        role: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    register(dto: CreateUserDto): Promise<User>;
    findByEmailWithRole(email: string): Promise<User | null>;
    findByIdWithRole(id: number): Promise<User | null>;
    findAll(): Promise<{
        id: number;
        first_name: string;
        last_name: string;
        second_last_name: string | null;
        email: string;
        phone: string | null;
        role: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        first_name: string;
        last_name: string;
        second_last_name: string | null;
        email: string;
        phone: string | null;
        role: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, dto: UpdateUserDto): Promise<{
        id: number;
        first_name: string;
        last_name: string;
        second_last_name: string | null;
        email: string;
        phone: string | null;
        role: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: number): Promise<{
        id: number;
        deleted: boolean;
    }>;
    updateRefreshTokenHash(userId: number, hash: string | null): Promise<void>;
    private requiredText;
    private databaseErrorCode;
    private toResponse;
}
