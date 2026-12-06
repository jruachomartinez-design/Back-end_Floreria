export declare class QueryProductsDto {
    search?: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    includeInactive?: boolean;
    sortBy?: 'id' | 'name' | 'price' | 'stock' | 'createdAt';
    order?: 'ASC' | 'DESC';
}
