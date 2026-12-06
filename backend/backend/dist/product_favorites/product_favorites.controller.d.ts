import { ProductFavoritesService } from './product_favorites.service';
import { CreateProductFavoriteDto } from './dto/create-product_favorite.dto';
import { UpdateProductFavoriteDto } from './dto/update-product_favorite.dto';
export declare class ProductFavoritesController {
    private readonly productFavoritesService;
    constructor(productFavoritesService: ProductFavoritesService);
    create(createProductFavoriteDto: CreateProductFavoriteDto): Promise<import("./entities/product_favorite.entity").ProductFavorite>;
    findAll(): Promise<import("./entities/product_favorite.entity").ProductFavorite[]>;
    findOne(id: string): Promise<import("./entities/product_favorite.entity").ProductFavorite>;
    update(id: string, updateProductFavoriteDto: UpdateProductFavoriteDto): Promise<import("./entities/product_favorite.entity").ProductFavorite>;
    remove(id: string): Promise<void>;
}
