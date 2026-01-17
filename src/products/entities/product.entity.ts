import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from '../../category/entities/category.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  price: number;

  @Column({ nullable: true })
  originalPrice?: number;

  @ManyToOne(() => Category, { eager: true })
  category: Category;

  @Column()
  img: string; // Cloudinary URL

  @Column({ nullable: true })
  badge?: string;

  @Column('json')
  variants: {
    colorName: string;
    colorCode: string;
    imageUrl: string;
  }[];

  @Column('float')
  rating: number;

  @Column()
  reviews: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
  