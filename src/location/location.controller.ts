import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { LocationService } from './location.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Location')
@ApiBearerAuth()
@Controller('location')
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  // ✅ GET USER LOCATION
  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiOperation({ summary: 'Get logged-in user location' })
  @ApiResponse({ status: 200, description: 'User location fetched successfully' })
  getLocation(@Req() req: any) {
    return this.locationService.getUserLocation(req.user.id);
  }

  // ✅ CREATE / UPDATE USER LOCATION
  @UseGuards(JwtAuthGuard)
  @Post('update')
  @ApiOperation({ summary: 'Create or update user location' })
  @ApiResponse({ status: 200, description: 'User location saved successfully' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        pincode: {
          type: 'string',
          example: '751024',
        },
        city: {
          type: 'string',
          example: 'Bhubaneswar',
        },
        state: {
          type: 'string',
          example: 'Odisha',
        },
        addressLine: {
          type: 'string',
          example: 'Near KIIT Square',
        },
        latitude: {
          type: 'number',
          example: 20.2961,
        },
        longitude: {
          type: 'number',
          example: 85.8245,
        },
      },
      required: ['pincode'],
    },
  })
  async updateLocation(
    @Req() req: any,
    @Body()
    body: {
      pincode: string;
      city?: string;
      state?: string;
      addressLine?: string;
      latitude?: number;
      longitude?: number;
    },
  ) {
    return this.locationService.setUserLocation(
      req.user.id,
      body.pincode,
      body.city,
      body.state,
      body.addressLine,
      body.latitude,
      body.longitude,
    );
  }
}
