import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { ProductFavoritesService } from './product_favorites.service';
import { CreateProductFavoriteDto } from './dto/create-product_favorite.dto';
import { UpdateProductFavoriteDto } from './dto/update-product_favorite.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import type { AuthUser } from '../auth/current-user.decorator';
import { CurrentUser } from '../auth/current-user.decorator';

// Requiere sesión. Clientes: solo sus propios registros. Admin: todos.
@Controller('product-favorites')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductFavoritesController {
  constructor(
    private readonly productFavoritesService: ProductFavoritesService,
  ) {}

  @Post()
  create(@Body() dto: CreateProductFavoriteDto, @CurrentUser() user: AuthUser) {
    return this.productFavoritesService.create(dto, user);
  }

  @Get()
  findAll(@CurrentUser() user: AuthUser) {
    return this.productFavoritesService.findAllFor(user);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: AuthUser,
  ) {
    return this.productFavoritesService.findOne(id, user);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductFavoriteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.productFavoritesService.update(id, dto, user);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: AuthUser) {
    return this.productFavoritesService.remove(id, user);
  }
}
