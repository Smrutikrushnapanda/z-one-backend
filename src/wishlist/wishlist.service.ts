import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wishlist } from './entities/wishlist.entity';
import { Product } from '../products/entities/product.entity';
import { User } from '../users/user.entity';
import { CreateWishlistDto } from './dto/create-wishlist.dto';

@Injectable()
export class WishlistService {
  constructor(
    @InjectRepository(Wishlist)
    private readonly wishlistRepo: Repository<Wishlist>,

    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  // ✅ Add product to wishlist
  async addToWishlist(userId: number, dto: CreateWishlistDto) {
    const { productId } = dto;

    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const product = await this.productRepo.findOne({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');

    const existing = await this.wishlistRepo.findOne({
      where: { user: { id: userId }, product: { id: productId } },
    });

    if (existing) {
      throw new ConflictException('Product already in wishlist');
    }

    const item = this.wishlistRepo.create({ user, product });
    return await this.wishlistRepo.save(item);
  }

  // ✅ Get all wishlist items for user
  async getUserWishlist(userId: number) {
    const items = await this.wishlistRepo.find({
      where: { user: { id: userId } },
      relations: ['product', 'product.category'], // so frontend gets full product
      order: { createdAt: 'DESC' },
    });

    // Just return products array (optional)
    return items.map((item) => item.product);
  }

  // ✅ Remove product from wishlist
  async removeFromWishlist(userId: number, productId: number) {
    const item = await this.wishlistRepo.findOne({
      where: {
        user: { id: userId },
        product: { id: productId },
      },
    });

    if (!item) {
      throw new NotFoundException('Wishlist item not found');
    }

    await this.wishlistRepo.remove(item);
    return { success: true };
  }
}
