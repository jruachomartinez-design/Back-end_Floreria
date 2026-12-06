import { CustomerAddressesService } from './customer_addresses.service';
import { CreateCustomerAddressDto } from './dto/create-customer_address.dto';
import { UpdateCustomerAddressDto } from './dto/update-customer_address.dto';
export declare class CustomerAddressesController {
    private readonly customerAddressesService;
    constructor(customerAddressesService: CustomerAddressesService);
    create(createCustomerAddressDto: CreateCustomerAddressDto): Promise<import("./entities/customer_address.entity").CustomerAddress>;
    findAll(): Promise<import("./entities/customer_address.entity").CustomerAddress[]>;
    findOne(id: number): Promise<import("./entities/customer_address.entity").CustomerAddress>;
    update(id: number, updateCustomerAddressDto: UpdateCustomerAddressDto): Promise<import("./entities/customer_address.entity").CustomerAddress>;
    remove(id: string): Promise<void>;
}
