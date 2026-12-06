import { Repository } from 'typeorm';
import { ProductFavorite } from './entities/product_favorite.entity';
import { User } from '../users/entities/user.entity';
import { Product } from '../products/entities/product.entity';
import { CreateProductFavoriteDto } from './dto/create-product_favorite.dto';
import { UpdateProductFavoriteDto } from './dto/update-product_favorite.dto';
export declare class ProductFavoritesService {
    private readonly productFavoriteRepository;
    private readonly userRepository;
    private readonly productRepository;
    constructor(productFavoriteRepository: Repository<ProductFavorite>, userRepository: Repository<User>, productRepository: Repository<Product>);
    create(createProductFavoriteDto: CreateProductFavoriteDto): Promise<ProductFavorite>;
    findAll(): Promise<ProductFavorite[]>;
    findByUser(userId: number): Promise<ProductFavorite[]>;
    findOne(id: number): Promise<ProductFavorite>;
    update(id: number, updateProductFavoriteDto: UpdateProductFavoriteDto): Promise<ProductFavorite>;
    remove(id: number): Promise<void>;
}
