"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedCustomerRole1794801000000 = void 0;
class SeedCustomerRole1794801000000 {
    name = 'SeedCustomerRole1794801000000';
    async up(queryRunner) {
        await queryRunner.query(`INSERT INTO public.roles (name) VALUES ('customer') ON CONFLICT (name) DO NOTHING`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DELETE FROM public.roles WHERE name = 'customer' AND NOT EXISTS (SELECT 1 FROM public.users WHERE role_id = roles.id)`);
    }
}
exports.SeedCustomerRole1794801000000 = SeedCustomerRole1794801000000;
//# sourceMappingURL=1794801000000-SeedCustomerRole.js.map