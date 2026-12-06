"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductFavoriteDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_product_favorite_dto_1 = require("./create-product_favorite.dto");
class UpdateProductFavoriteDto extends (0, mapped_types_1.PartialType)(create_product_favorite_dto_1.CreateProductFavoriteDto) {
}
exports.UpdateProductFavoriteDto = UpdateProductFavoriteDto;
//# sourceMappingURL=update-product_favorite.dto.js.map