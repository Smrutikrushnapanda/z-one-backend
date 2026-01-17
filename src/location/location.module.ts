import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Location } from './location.entity';
import { LocationService } from './location.service';
import { LocationController } from './location.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Location]), // ✅ This is the missing piece
    UsersModule,
  ],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
