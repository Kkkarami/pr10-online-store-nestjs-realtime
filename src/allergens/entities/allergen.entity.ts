import { Entity, PrimaryGeneratedColumn, Column, ManyToMany} from 'typeorm';
import { DishEntity } from '../../dishes/entities/dish.entity';

@Entity('allergens')
export class AllergenEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('varchar', { length: 100, unique: true })
    name: string;

    @ManyToMany(() => DishEntity, (dish) => dish.allergens)
    dishes: DishEntity[];
}