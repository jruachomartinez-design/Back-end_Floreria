import { Product } from '../../../backend/dist/products/entities/product.entity';
export declare class Category {
    id: number;
    name: string;
    description: string | null;
    products: Product[];
    createdAt: Date;
    updatedAt: Date;
}
