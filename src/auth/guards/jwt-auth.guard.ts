import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { SessionsService } from '../sessions.service';
import type { AuthUser } from '../current-user.decorator';

/**
 * Valida el access token (Bearer) y que su sesión (`sid`) siga activa.
 * Así, cerrar una sesión desde otro dispositivo la invalida de inmediato,
 * sin esperar a que el access token expire.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly sessionsService: SessionsService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Missing or invalid Authorization header',
      );
    }

    let payload: AuthUser;
    try {
      payload = await this.jwtService.verifyAsync<AuthUser>(
        authHeader.slice(7),
        {
          secret: this.configService.getOrThrow<string>('JWT_SECRET'),
        },
      );
    } catch {
      throw new UnauthorizedException('Invalid or expired access token');
    }

    if (
      !payload.sid ||
      !(await this.sessionsService.isActive(payload.sid, payload.sub))
    ) {
      throw new UnauthorizedException('Session has been closed');
    }

    request['user'] = payload;
    return true;
  }
}
