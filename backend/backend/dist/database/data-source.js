"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
const typeorm_1 = require("typeorm");
const database_config_1 = require("./database.config");
(0, dotenv_1.config)({
    path: '.env',
    override: true,
});
exports.default = new typeorm_1.DataSource((0, database_config_1.getDatabaseOptions)());
//# sourceMappingURL=data-source.js.map