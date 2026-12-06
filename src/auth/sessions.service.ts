import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, MoreThan, Not, Repository } from 'typeorm';
import { UserSession } from './entities/user-session.entity';

export interface SessionMetadata {
  userAgent?: string | null;
  ip?: string | null;
}

/**
 * Administra las sesiones por dispositivo (multisesión).
 * Cada login crea una sesión; el refresh token y el access token llevan su id (`sid`),
 * así que revocar una sesión invalida de inmediato ambos tokens de ese dispositivo.
 */
@Injectable()
export class SessionsService {
  constructor(
    @InjectRepository(UserSession)
    private readonly sessions: Repository<UserSession>,
  ) {}

  create(userId: number, meta: SessionMetadata, expiresAt: Date) {
    return this.sessions.save(
      this.sessions.create({
        userId,
        user_agent: meta.userAgent?.slice(0, 255) ?? null,
        ip_address: meta.ip?.slice(0, 45) ?? null,
        expires_at: expiresAt,
        refresh_token_hash: null,
      }),
    );
  }

  async rotate(id: number, refreshTokenHash: string, expiresAt: Date) {
    await this.sessions.update(id, {
      refresh_token_hash: refreshTokenHash,
      expires_at: expiresAt,
      last_used_at: new Date(),
    });
  }

  /** Sesión vigente: no revocada y no expirada. */
  findActive(id: number, userId: number): Promise<UserSession | null> {
    return this.sessions.findOneBy({
      id,
      userId,
      revoked_at: IsNull(),
      expires_at: MoreThan(new Date()),
    });
  }

  async isActive(id: number, userId: number): Promise<boolean> {
    return (await this.findActive(id, userId)) !== null;
  }

  listActive(userId: number): Promise<UserSession[]> {
    return this.sessions.find({
      where: {
        userId,
        revoked_at: IsNull(),
        expires_at: MoreThan(new Date()),
      },
      order: { last_used_at: 'DESC' },
    });
  }

  async revoke(id: number, userId: number): Promise<void> {
    const result = await this.sessions.update(
      { id, userId, revoked_at: IsNull() },
      { revoked_at: new Date() },
    );
    if (!result.affected) {
      throw new NotFoundException(`Session ${id} not found`);
    }
  }

  /** Revoca todas las sesiones del usuario, opcionalmente conservando una. */
  async revokeAll(userId: number, exceptId?: number): Promise<number> {
    const result = await this.sessions.update(
      {
        userId,
        revoked_at: IsNull(),
        ...(exceptId !== undefined && { id: Not(exceptId) }),
      },
      { revoked_at: new Date() },
    );
    return result.affected ?? 0;
  }
}
