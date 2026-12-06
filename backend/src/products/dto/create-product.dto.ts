import { IsBoolean, IsInt, IsNumber, IsOptional, IsPositive, IsString, IsUrl, MaxLength, Min,MinLength, } from 'class-validator';

export class CreateProductDto {
    @IsString()
    @MinLength(1)
    @MaxLength(100)
    name!: string;

    @IsOptional()
    @IsString()
    description?: string | null;

    @IsOptional()
    @IsUrl({}, { message: 'image_url must be a valid URL' })
    @MaxLength(255)
    image_url?: string | null;

    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0)
    price!: number;

    @IsInt()
    @Min(0)
    stock!: number;

    @IsOptional()
    @IsBoolean()
    is_active?: boolean;

    @IsInt()
    @IsPositive()
    categoryId!: number;
}