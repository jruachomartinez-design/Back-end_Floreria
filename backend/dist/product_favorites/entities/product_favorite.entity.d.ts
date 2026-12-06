import { User } from '../../users/entities/user.entity';
import { Product } from '../../products/entities/product.entity';
export declare class ProductFavorite {
    id: number;
    userId: number;
    productId: number;
    user: User;
    product: Product;
    createdAt: Date;
    updatedAt: Date;
}
