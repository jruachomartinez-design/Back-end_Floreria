import { MigrationInterface, QueryRunner } from "typeorm";
export declare class AddRefreshTokenHash1795913516391 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
