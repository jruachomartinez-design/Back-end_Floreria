import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const { categoryId, price, stock, image_url, description, is_active, ...rest } =
      createProductDto;

    const category = await this.categoryRepository.findOneBy({ id: categoryId });
    if (!category) {
      throw new NotFoundException(`Category with id ${categoryId} not found`);
    }

    const product = this.productRepository.create({
      ...rest,
      description: description ?? null,
      image_url: image_url ?? null,
      price: price.toFixed(2),
      stock,
      is_active: is_active ?? true,
      categoryId,
    });

    const saved = await this.productRepository.save(product);
    return this.findOne(saved.id, true);
  }

  async findAll(query: QueryProductsDto): Promise<Product[]> {
    const {
      search,
      categoryId,
      minPrice,
      maxPrice,
      inStock,
      includeInactive = false,
      sortBy = 'id',
      order = 'ASC',
    } = query;

    if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
      throw new BadRequestException('minPrice cannot be greater than maxPrice');
    }

    const qb = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category');

    if (!includeInactive) {
      qb.andWhere('product.is_active = :isActive', { isActive: true });
    }

    if (search?.trim()) {
      qb.andWhere(
        '(product.name ILIKE :search OR product.description ILIKE :search)',
        // Se escapan los comodines de LIKE para que "%" o "_" se busquen como texto.
        { search: `%${search.trim().replace(/[\\%_]/g, '\\$&')}%` },
      );
    }

    if (categoryId !== undefined) {
      qb.andWhere('product.categoryId = :categoryId', { categoryId });
    }

    if (minPrice !== undefined) {
      qb.andWhere('product.price >= :minPrice', { minPrice });
    }

    if (maxPrice !== undefined) {
      qb.andWhere('product.price <= :maxPrice', { maxPrice });
    }

    if (inStock !== undefined) {
      if (inStock) {
        qb.andWhere('product.stock > 0');
      } else {
        qb.andWhere('product.stock = 0');
      }
    }

    qb.orderBy(`product.${sortBy}`, order);

    return qb.getMany();
  }

  async findOne(id: number, includeInactive = false): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: includeInactive ? { id } : { id, is_active: true },
      relations: { category: true },
    });

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const { categoryId, price, stock, image_url, ...rest } = updateProductDto;

    if (categoryId !== undefined) {
      const category = await this.categoryRepository.findOneBy({ id: categoryId });
      if (!category) {
        throw new NotFoundException(`Category with id ${categoryId} not found`);
      }
    }

    const product = await this.productRepository.preload({
      id,
      ...rest,
      ...(categoryId !== undefined && { categoryId }),
      ...(image_url !== undefined && { image_url }),
      ...(price !== undefined && { price: price.toFixed(2) }),
      ...(stock !== undefined && { stock }),
    });

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    await this.productRepository.save(product);
    return this.findOne(id, true);
  }

  async updateAvailability(
    id: number,
    dto: UpdateAvailabilityDto,
  ): Promise<Product> {
    if (dto.is_active === undefined && dto.stock === undefined) {
      throw new BadRequestException(
        'Provide at least is_active or stock to update availability',
      );
    }

    const product = await this.findOne(id, true);

    if (dto.stock !== undefined) {
      product.stock = dto.stock;
    }

    if (dto.is_active !== undefined) {
      product.is_active = dto.is_active;
    }

    await this.productRepository.save(product);
    return this.findOne(id, true);
  }

  async softRemove(id: number): Promise<void> {
    const product = await this.findOne(id, true);
    if (!product.is_active) {
      return;
    }
    product.is_active = false;
    await this.productRepository.save(product);
  }
}