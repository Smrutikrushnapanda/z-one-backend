import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cart } from './entities/cart.entity';
import { Product } from '../products/entities/product.entity';
import { User } from '../users/user.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepo: Repository<Cart>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  // ✅ ADD TO CART
  async addToCart(userId: number, dto: AddToCartDto) {
    const { productId, quantity, size, color } = dto;

    if (!quantity || quantity < 1) {
      throw new ConflictException('Quantity must be at least 1');
    }

    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const product = await this.productRepo.findOne({
      where: { id: productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    const existing = await this.cartRepo.findOne({
      where: {
        user: { id: userId },
        product: { id: productId },
        size,
        color,
      },
      relations: ['product'],
    });

    if (existing) {
      existing.quantity += quantity;
      const updated = await this.cartRepo.save(existing);

      return {
        id: updated.id,
        product: updated.product,
        quantity: updated.quantity,
        size: updated.size,
        color: updated.color,
        createdAt: updated.createdAt,
      };
    }

    const item = this.cartRepo.create({
      user,
      product,
      quantity,
      size,
      color,
    });

    const saved = await this.cartRepo.save(item);

    return {
      id: saved.id,
      product,
      quantity: saved.quantity,
      size: saved.size,
      color: saved.color,
      createdAt: saved.createdAt,
    };
  }

  // ✅ GET USER CART
  async getUserCart(userId: number) {
    const items = await this.cartRepo.find({
      where: { user: { id: userId } },
      relations: ['product'],
      order: { createdAt: 'DESC' },
    });

    return items.map((item) => ({
      id: item.id,
      product: item.product,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      createdAt: item.createdAt,
    }));
  }

// ✅✅✅ UPDATE QUANTITY – FINAL FIX
async updateQuantity(userId: number, cartItemId: number, quantity: number) {
  console.log('SERVICE quantity:', quantity);

  const safeQty = Number(quantity);

  if (isNaN(safeQty) || safeQty < 1) {
    throw new ConflictException('Quantity must be at least 1');
  }

  const item = await this.cartRepo.findOne({
    where: {
      id: cartItemId,
      user: { id: userId },
    },
    relations: ['product'],
  });

  if (!item) throw new NotFoundException('Cart item not found');

  item.quantity = safeQty;

  const updated = await this.cartRepo.save(item);

  return {
    id: updated.id,
    product: updated.product,
    quantity: updated.quantity,
    size: updated.size,
    color: updated.color,
    createdAt: updated.createdAt,
  };
}


  // ✅ REMOVE FROM CART
  async removeFromCart(userId: number, cartItemId: number) {
    const item = await this.cartRepo.findOne({
      where: {
        id: cartItemId,
        user: { id: userId },
      },
    });

    if (!item) throw new NotFoundException('Cart item not found');

    await this.cartRepo.remove(item);
    return { success: true };
  }

  // ✅ CLEAR FULL CART
  async clearCart(userId: number) {
    const items = await this.cartRepo.find({
      where: { user: { id: userId } },
    });

    await this.cartRepo.remove(items);
    return { success: true };
  }
}
