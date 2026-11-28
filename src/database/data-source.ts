import { DataSource } from 'typeorm';
import { DishEntity } from '../dishes/entities/dish.entity';
import { MenuCategoryEntity } from '../menu-categories/entities/menu-category.entity';
import { AllergenEntity } from '../allergens/entities/allergen.entity';
import { UserEntity } from '../users/entities/user.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'nest_user',
  password: 'nest_password',
  database: 'store_db',
  entities: [DishEntity, MenuCategoryEntity, AllergenEntity, UserEntity],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  synchronize: false,
});