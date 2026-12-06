"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedAdminRole1794802000000 = void 0;
class SeedAdminRole1794802000000 {
    name = 'SeedAdminRole1794802000000';
    async up(queryRunner) {
        await queryRunner.query(`INSERT INTO public.roles (name) VALUES ('admin') ON CONFLICT (name) DO NOTHING`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DELETE FROM public.roles WHERE name = 'admin' AND NOT EXISTS (SELECT 1 FROM public.users WHERE role_id = roles.id)`);
    }
}
exports.SeedAdminRole1794802000000 = SeedAdminRole1794802000000;
//# sourceMappingURL=1794802000000-SeedAdminRole.js.map