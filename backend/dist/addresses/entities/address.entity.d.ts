import { CustomerAddress } from '../../customer_addresses/entities/customer_address.entity';
export declare class Address {
    id: number;
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    customer_addresses: CustomerAddress[];
    createdAt: Date;
    updatedAt: Date;
}
