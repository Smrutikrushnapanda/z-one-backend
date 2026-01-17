import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Location } from './location.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class LocationService {
  constructor(
    @InjectRepository(Location)
    private readonly locationRepo: Repository<Location>,
    private readonly usersService: UsersService,
  ) {}

  async getUserLocation(userId: number) {
    const location = await this.locationRepo.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });
    if (!location) {
      throw new NotFoundException('No location found for this user');
    }
    return location;
  }

  async setUserLocation(
    userId: number,
    pincode: string,
    city?: string,
    state?: string,
    addressLine?: string,
    latitude?: number,
    longitude?: number,
  ) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    let location = await this.locationRepo.findOne({ where: { user: { id: userId } } });

    if (location) {
      // Update existing
      location.pincode = pincode ?? location.pincode;
      location.city = city ?? location.city;
      location.state = state ?? location.state;
      location.addressLine = addressLine ?? location.addressLine;
      location.latitude = latitude ?? location.latitude;
      location.longitude = longitude ?? location.longitude;
    } else {
      // Create new
      location = this.locationRepo.create({
        user,
        pincode,
        city,
        state,
        addressLine,
        latitude,
        longitude,
      });
    }

    const savedLocation = await this.locationRepo.save(location);

    // ✅ Return back saved data for frontend
    return {
      message: 'Location updated successfully',
      location: savedLocation,
    };
  }
}
