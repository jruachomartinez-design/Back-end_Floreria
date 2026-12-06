"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCustomerAddressDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_customer_address_dto_1 = require("./create-customer_address.dto");
class UpdateCustomerAddressDto extends (0, mapped_types_1.PartialType)(create_customer_address_dto_1.CreateCustomerAddressDto, {
    skipNullProperties: false,
}) {
}
exports.UpdateCustomerAddressDto = UpdateCustomerAddressDto;
//# sourceMappingURL=update-customer_address.dto.js.map