import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { UserSession } from './entities/user-session.entity';
import { SessionsService } from './sessions.service';
import { MfaService } from './mfa.service';
import { MailService } from './mail.service';
import { PasswordRecoveryService } from './password-recovery.service';

// Global: los guards (JwtAuthGuard necesita SessionsService) se usan en todos los módulos.
@Global()
@Module({
  imports: [
    UsersModule,
    TypeOrmModule.forFeature([UserSession]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        for (const key of ['JWT_SECRET', 'JWT_REFRESH_SECRET']) {
          const value = config.get<string>(key);
          if (!value || value.length < 32) {
            throw new Error(
              `${key} must be configured with at least 32 characters`,
            );
          }
        }
        return { secret: config.get<string>('JWT_SECRET') };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    SessionsService,
    MfaService,
    MailService,
    PasswordRecoveryService,
    JwtAuthGuard,
    RolesGuard,
  ],
  exports: [JwtAuthGuard, RolesGuard, SessionsService, JwtModule, MailService],
})
export class AuthModule {}
