import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AadBanner } from './entities/aadbanner.entity';

@Injectable()
export class AadbannerService {
  constructor(
    @InjectRepository(AadBanner)
    private readonly bannerRepo: Repository<AadBanner>,
  ) {}

  // ✅ POST (Only ONE active at a time)
  async create(imageUrl: string, isActive: boolean) {
    if (isActive === true) {
      // ✅ Deactivate ALL active banners safely
      await this.bannerRepo
        .createQueryBuilder()
        .update(AadBanner)
        .set({ isActive: false })
        .where("isActive = :status", { status: true })
        .execute();
    }

    const banner = this.bannerRepo.create({
      imageUrl,
      isActive,
    });

    return this.bannerRepo.save(banner);
  }

  // ✅ GET ALL
  findAll() {
    return this.bannerRepo.find();
  }

  // ✅ GET ONLY ACTIVE
  findActive() {
    return this.bannerRepo.findOne({
      where: { isActive: true },
    });
  }

  // ✅ PATCH (Only ONE active at a time)
  async update(id: number, imageUrl: string, isActive: boolean) {
    if (isActive === true) {
      await this.bannerRepo
        .createQueryBuilder()
        .update(AadBanner)
        .set({ isActive: false })
        .where("isActive = :status", { status: true })
        .execute();
    }

    return this.bannerRepo.update(id, {
      imageUrl,
      isActive,
    });
  }

  // ✅ DELETE
  remove(id: number) {
    return this.bannerRepo.delete(id);
  }
}
