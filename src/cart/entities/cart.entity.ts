import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Unique,
} from 'typeorm';
import { User } from '../../users/user.entity';
import { Product } from '../../products/entities/product.entity';

@Entity('cart')
@Unique(['user', 'product', 'size', 'color'])
export class Cart {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Product, { eager: true, onDelete: 'CASCADE' })
  product: Product;

  @Column()
  quantity: number;

  @Column()
  size: string;

  @Column()
  color: string;

  @CreateDateColumn()
  createdAt: Date;
}
