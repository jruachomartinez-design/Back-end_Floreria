import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Unidad 3 — seguridad:
 * - user_sessions: una fila por dispositivo/sesión (multisesión, cierre remoto).
 * - users: MFA (TOTP), pregunta secreta y token de restablecimiento de contraseña.
 *
 * Es aditiva a propósito: users.refresh_token_hash ya no se usa, pero se conserva
 * para no romper ramas que aún dependan de ella. Se puede eliminar en otra migración.
 */
export class AddSessionsMfaRecovery1796600000000 implements MigrationInterface {
  name = 'AddSessionsMfaRecovery1796600000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "user_sessions" (
        "id" integer GENERATED ALWAYS AS IDENTITY NOT NULL,
        "user_id" integer NOT NULL,
        "refresh_token_hash" character varying(64),
        "user_agent" character varying(255),
        "ip_address" character varying(45),
        "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL,
        "revoked_at" TIMESTAMP WITH TIME ZONE,
        "last_used_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "user_sessions_pkey" PRIMARY KEY ("id"),
        CONSTRAINT "fk_user_sessions_user" FOREIGN KEY ("user_id")
          REFERENCES "users"("id") ON DELETE CASCADE
      )`);
    await queryRunner.query(
      `CREATE INDEX "idx_user_sessions_user_id" ON "user_sessions" ("user_id")`,
    );

    await queryRunner.query(`
      ALTER TABLE "users"
        ADD "mfa_enabled" boolean NOT NULL DEFAULT false,
        ADD "mfa_secret" character varying(255),
        ADD "security_question" character varying(255),
        ADD "security_answer_hash" character varying(255),
        ADD "password_reset_token_hash" character varying(64),
        ADD "password_reset_expires_at" TIMESTAMP WITH TIME ZONE`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
        DROP COLUMN "password_reset_expires_at",
        DROP COLUMN "password_reset_token_hash",
        DROP COLUMN "security_answer_hash",
        DROP COLUMN "security_question",
        DROP COLUMN "mfa_secret",
        DROP COLUMN "mfa_enabled"`);
    await queryRunner.query(`DROP INDEX "idx_user_sessions_user_id"`);
    await queryRunner.query(`DROP TABLE "user_sessions"`);
  }
}
