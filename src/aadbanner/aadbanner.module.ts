import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AadbannerService } from './aadbanner.service';
import { AadbannerController } from './aadbanner.controller';
import { AadBanner } from './entities/aadbanner.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AadBanner])], // ✅ REQUIRED
  controllers: [AadbannerController],
  providers: [AadbannerService],
})
export class AadbannerModule {}
