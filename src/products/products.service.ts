import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../category/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilterProductDto } from './dto/filter-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  // ✅ CREATE
  async create(dto: CreateProductDto) {
    const category = await this.categoryRepo.findOne({
      where: { id: dto.categoryId },
    });

    if (!category) {
      throw new NotFoundException(`Category with ID ${dto.categoryId} not found`);
    }

    const product = this.productRepo.create({
      name: dto.name,
      price: dto.price,
      originalPrice: dto.originalPrice,
      category,
      img: dto.img || dto.variants?.[0]?.imageUrl || '',
      badge: dto.badge,
      variants: dto.variants ?? [],
      rating: dto.rating,
      reviews: dto.reviews,
      isActive: dto.isActive ?? true,
    });

    return this.productRepo.save(product);
  }

  // ✅ GET ALL
  findAll() {
    return this.productRepo.find({
      relations: ['category'],
      order: { createdAt: 'DESC' },
    });
  }

  // ✅ GET ACTIVE
  findActive() {
    return this.productRepo.find({
      where: { isActive: true },
      relations: ['category'],
      order: { createdAt: 'DESC' },
    });
  }

  // ✅ GET ONE
  async findOne(id: number) {
    const product = await this.productRepo.findOne({
      where: { id },
      relations: ['category'],
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  // ✅ BY CATEGORY
  findByCategory(categoryId: number) {
    return this.productRepo.find({
      where: {
        category: { id: categoryId },
        isActive: true,
      },
      relations: ['category'],
      order: { createdAt: 'DESC' },
    });
  }

  // ✅ FILTER
  async filterProducts(filters: FilterProductDto) {
    const qb = this.productRepo
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where('product.isActive = true');

    if (filters.categoryId) {
      qb.andWhere('category.id = :id', { id: filters.categoryId });
    }

    if (filters.minPrice !== undefined) {
      qb.andWhere('product.price >= :min', { min: filters.minPrice });
    }

    if (filters.maxPrice !== undefined) {
      qb.andWhere('product.price <= :max', { max: filters.maxPrice });
    }

    if (filters.search) {
      qb.andWhere('LOWER(product.name) LIKE LOWER(:search)', {
        search: `%${filters.search}%`,
      });
    }

    if (filters.minRating !== undefined) {
      qb.andWhere('product.rating >= :rating', {
        rating: filters.minRating,
      });
    }

    return qb.orderBy('product.createdAt', 'DESC').getMany();
  }

  // ✅ UPDATE
  async update(id: number, dto: UpdateProductDto) {
    const product = await this.findOne(id);

    if (dto.categoryId) {
      const category = await this.categoryRepo.findOne({
        where: { id: dto.categoryId },
      });

      if (!category) {
        throw new NotFoundException(`Category with ID ${dto.categoryId} not found`);
      }

      product.category = category;
    }

    Object.assign(product, dto);

    if (dto.variants?.length) {
      product.img = dto.variants[0].imageUrl;
    }

    return this.productRepo.save(product);
  }

  // ✅ DELETE
  async remove(id: number) {
    const product = await this.findOne(id);
    await this.productRepo.remove(product);
    return { message: `Product with ID ${id} deleted successfully` };
  }
}
