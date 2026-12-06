import { IsBoolean, IsInt, IsOptional, Min } from 'class-validator';

export class UpdateAvailabilityDto {
    @IsOptional()
    @IsBoolean()
    is_active?: boolean;

    @IsOptional()
    @IsInt()
    @Min(0)
    stock?: number;
}