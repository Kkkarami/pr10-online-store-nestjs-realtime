import { Module } from '@nestjs/common';
import { DishesController } from './dishes.controller';
import { DishesService } from './dishes.service';
import { SharedModule } from '../shared/shared.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DishEntity } from './entities/dish.entity';
import { MenuCategoryEntity } from '../menu-categories/entities/menu-category.entity';
import { AllergenEntity } from '../allergens/entities/allergen.entity';

@Module({
    imports: [
        SharedModule,
        TypeOrmModule.forFeature([DishEntity, MenuCategoryEntity, AllergenEntity]),
    ],
    controllers: [DishesController],
    providers: [DishesService],
    exports: [DishesService],
})
export class DishesModule {}