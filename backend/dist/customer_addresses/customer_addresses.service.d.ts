import { Repository } from 'typeorm';
import { CustomerAddress } from './entities/customer_address.entity';
import { User } from '../../backend/dist/users/entities/user.entity';
import { Address } from '../addresses/entities/address.entity';
import { CreateCustomerAddressDto } from './dto/create-customer_address.dto';
import { UpdateCustomerAddressDto } from './dto/update-customer_address.dto';
export declare class CustomerAddressesService {
    private readonly customerAddressRepository;
    private readonly userRepository;
    private readonly addressRepository;
    constructor(customerAddressRepository: Repository<CustomerAddress>, userRepository: Repository<User>, addressRepository: Repository<Address>);
    create(createCustomerAddressDto: CreateCustomerAddressDto): Promise<CustomerAddress>;
    findAll(): Promise<CustomerAddress[]>;
    findOne(id: number): Promise<CustomerAddress>;
    update(id: number, updateCustomerAddressDto: UpdateCustomerAddressDto): Promise<CustomerAddress>;
    remove(id: number): Promise<void>;
}
