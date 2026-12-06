"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDatabaseOptions = getDatabaseOptions;
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
function getDatabaseOptions() {
    const sslEnabled = process.env.DB_SSL === 'true';
    let ssl = false;
    if (sslEnabled) {
        const caPath = process.env.DB_CA_CERT;
        if (!caPath) {
            throw new Error('DB_CA_CERT is required when DB_SSL=true');
        }
        ssl = {
            ca: (0, node_fs_1.readFileSync)((0, node_path_1.resolve)(process.cwd(), caPath), 'utf8'),
            rejectUnauthorized: true,
        };
    }
    return {
        type: 'postgres',
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT ?? 5432),
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl,
        connectTimeoutMS: 5000,
        entities: [(0, node_path_1.join)(__dirname, '..', '**', '*.entity{.ts,.js}')],
        migrations: [(0, node_path_1.join)(__dirname, 'migrations', '*{.ts,.js}')],
        synchronize: false,
        migrationsRun: false,
        migrationsTableName: 'typeorm_migrations',
        migrationsTransactionMode: 'all',
    };
}
//# sourceMappingURL=database.config.js.map