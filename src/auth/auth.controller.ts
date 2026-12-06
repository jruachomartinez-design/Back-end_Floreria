import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  ParseIntPipe,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { AuthService } from './auth.service';
import { PasswordRecoveryService } from './password-recovery.service';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { MfaCodeDto, MfaLoginDto } from './dto/mfa.dto';
import {
  ForgotPasswordDto,
  ResetPasswordDto,
  ResetWithAnswerDto,
  SetSecurityQuestionDto,
} from './dto/password-recovery.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import type { AuthUser } from './current-user.decorator';
import { CurrentUser } from './current-user.decorator';
import { SessionMetadata } from './sessions.service';

const sessionMeta = (req: Request): SessionMetadata => ({
  userAgent: req.headers['user-agent'] ?? null,
  ip: req.ip ?? null,
});

// Límite estricto para endpoints sensibles a fuerza bruta: 5 intentos por minuto por IP.
const STRICT = { default: { limit: 5, ttl: 60_000 } };

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly recoveryService: PasswordRecoveryService,
  ) {}

  // ---------- Registro, login y MFA ----------

  @Post('signup')
  @Throttle(STRICT)
  signup(@Body() dto: CreateUserDto, @Req() req: Request) {
    return this.authService.signup(dto, sessionMeta(req));
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  login(@Body() dto: LoginDto, @Req() req: Request) {
    return this.authService.login(dto, sessionMeta(req));
  }

  @Post('mfa/verify')
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  verifyMfa(@Body() dto: MfaLoginDto, @Req() req: Request) {
    return this.authService.verifyMfaLogin(
      dto.mfa_token,
      dto.code,
      sessionMeta(req),
    );
  }

  @Post('mfa/setup')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  setupMfa(@CurrentUser() user: AuthUser) {
    return this.authService.startMfaSetup(user.sub);
  }

  @Post('mfa/enable')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  enableMfa(@CurrentUser() user: AuthUser, @Body() dto: MfaCodeDto) {
    return this.authService.enableMfa(user.sub, dto.code);
  }

  @Post('mfa/disable')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  disableMfa(@CurrentUser() user: AuthUser, @Body() dto: MfaCodeDto) {
    return this.authService.disableMfa(user.sub, dto.code);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  me(@CurrentUser() user: AuthUser) {
    return this.authService.me(user.sub);
  }

  /** Edita el perfil propio y, opcionalmente, la contraseña. Pide la contraseña actual. */
  @Patch('me')
  @UseGuards(JwtAuthGuard)
  @Throttle(STRICT)
  updateMe(@CurrentUser() user: AuthUser, @Body() dto: UpdateProfileDto) {
    return this.authService.updateProfile(user.sub, user.sid, dto);
  }

  // ---------- Sesiones ----------

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshTokens(dto.refresh_token);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  logout(@CurrentUser() user: AuthUser) {
    return this.authService.logout(user.sub, user.sid);
  }

  /** Lista las sesiones activas del usuario (una por dispositivo). */
  @Get('sessions')
  @UseGuards(JwtAuthGuard)
  sessions(@CurrentUser() user: AuthUser) {
    return this.authService.listSessions(user.sub, user.sid);
  }

  /** Cierra todas las sesiones excepto la actual. */
  @Delete('sessions')
  @UseGuards(JwtAuthGuard)
  revokeOthers(@CurrentUser() user: AuthUser) {
    return this.authService.revokeOtherSessions(user.sub, user.sid);
  }

  /** Cierra una sesión concreta (por ejemplo, la de otro dispositivo). */
  @Delete('sessions/:id')
  @UseGuards(JwtAuthGuard)
  revokeSession(
    @CurrentUser() user: AuthUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.authService.revokeSession(user.sub, id);
  }

  // ---------- Recuperación de contraseña ----------

  @Post('password/forgot')
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.recoveryService.requestEmailReset(dto.email);
  }

  @Post('password/reset')
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.recoveryService.resetWithEmailToken(
      dto.email,
      dto.token,
      dto.new_password,
    );
  }

  @Post('password/question')
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  securityQuestion(@Body() dto: ForgotPasswordDto) {
    return this.recoveryService.getSecurityQuestion(dto.email);
  }

  @Post('password/reset-with-answer')
  @HttpCode(HttpStatus.OK)
  @Throttle(STRICT)
  resetWithAnswer(@Body() dto: ResetWithAnswerDto) {
    return this.recoveryService.resetWithAnswer(
      dto.email,
      dto.answer,
      dto.new_password,
    );
  }

  @Put('security-question')
  @UseGuards(JwtAuthGuard)
  @Throttle(STRICT)
  setSecurityQuestion(
    @CurrentUser() user: AuthUser,
    @Body() dto: SetSecurityQuestionDto,
  ) {
    return this.recoveryService.setSecurityQuestion(
      user.sub,
      dto.current_password,
      dto.question,
      dto.answer,
    );
  }
}
