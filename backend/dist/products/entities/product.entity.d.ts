import { Category } from '../../categories/entities/category.entity';
import { ProductFavorite } from '../../product_favorites/entities/product_favorite.entity';
import { OrderItem } from '../../order_items/entities/order_item.entity';
export declare class Product {
    id: number;
    categoryId: number;
    name: string;
    description: string | null;
    image_url: string | null;
    price: string;
    stock: number;
    is_active: boolean;
    category: Category;
    product_favorites: ProductFavorite[];
    order_items: OrderItem[];
    createdAt: Date;
    updatedAt: Date;
}
