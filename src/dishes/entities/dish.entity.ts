import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, ManyToMany, JoinTable } from 'typeorm';
import { MenuCategoryEntity } from '../../menu-categories/entities/menu-category.entity';
import { AllergenEntity } from '../../allergens/entities/allergen.entity';

@Entity('dishes')
export class DishEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('varchar', {length: 120})
    title: string;

    @Column('decimal', {precision: 8, scale: 2 })
    price: number;

    @Column('integer')
    weightGrams: number;

    @Column('integer')
    calories: number;

    @Column('boolean')
    isSpicy: boolean;

    @ManyToOne(() => MenuCategoryEntity, (category) => category.dishes, {
        nullable: true,
        onDelete: 'SET NULL',
    })
    @JoinColumn({ name: 'categoryId' })
    category: MenuCategoryEntity;

    @ManyToMany(() => AllergenEntity, (allergen) => allergen.dishes, {
    cascade: true,
    })
    @JoinTable({ name: 'dish_allergens' })
    allergens: AllergenEntity[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}