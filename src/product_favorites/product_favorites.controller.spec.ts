import { Test, TestingModule } from '@nestjs/testing';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { ProductFavoritesController } from './product_favorites.controller';
import { ProductFavoritesService } from './product_favorites.service';

describe('ProductFavoritesController', () => {
  let controller: ProductFavoritesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductFavoritesController],
      providers: [{ provide: ProductFavoritesService, useValue: {} }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ProductFavoritesController>(
      ProductFavoritesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
