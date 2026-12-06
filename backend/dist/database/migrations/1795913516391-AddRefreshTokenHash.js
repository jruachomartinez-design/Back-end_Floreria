"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddRefreshTokenHash1795913516391 = void 0;
class AddRefreshTokenHash1795913516391 {
    name = 'AddRefreshTokenHash1795913516391';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "users" ADD "refresh_token_hash" character varying(255)`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "refresh_token_hash"`);
    }
}
exports.AddRefreshTokenHash1795913516391 = AddRefreshTokenHash1795913516391;
//# sourceMappingURL=1795913516391-AddRefreshTokenHash.js.map