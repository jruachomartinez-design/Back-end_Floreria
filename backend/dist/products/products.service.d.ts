import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';
export declare class ProductsService {
    private readonly productRepository;
    private readonly categoryRepository;
    constructor(productRepository: Repository<Product>, categoryRepository: Repository<Category>);
    create(createProductDto: CreateProductDto): Promise<Product>;
    findAll(query: QueryProductsDto): Promise<Product[]>;
    findOne(id: number, includeInactive?: boolean): Promise<Product>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<Product>;
    updateAvailability(id: number, dto: UpdateAvailabilityDto): Promise<Product>;
    softRemove(id: number): Promise<void>;
}
