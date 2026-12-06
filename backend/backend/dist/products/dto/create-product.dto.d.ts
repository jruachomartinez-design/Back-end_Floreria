export declare class CreateProductDto {
    name: string;
    description?: string | null;
    image_url?: string | null;
    price: number;
    stock: number;
    is_active?: boolean;
    categoryId: number;
}
