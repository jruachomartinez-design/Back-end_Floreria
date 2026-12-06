import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/** Payload del access token que JwtAuthGuard coloca en `request.user`. */
export interface AuthUser {
  sub: number;
  role: string;
  /** Id de la sesión (dispositivo) en user_sessions. */
  sid: number;
}

/** Inyecta el usuario autenticado (requiere JwtAuthGuard en la ruta). */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser =>
    ctx.switchToHttp().getRequest<{ user: AuthUser }>().user,
);

export const isAdmin = (user: AuthUser): boolean => user.role === 'admin';
