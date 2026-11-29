import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRefreshTokenHash1795913516391 implements MigrationInterface {
    name = 'AddRefreshTokenHash1795913516391'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "refresh_token_hash" character varying(255)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "refresh_token_hash"`);
    }

}
