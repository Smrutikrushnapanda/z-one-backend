import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { AadbannerService } from './aadbanner.service';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Ad Banner')
@Controller('aadbanner')
export class AadbannerController {
  constructor(private readonly aadbannerService: AadbannerService) {}

  // ✅ POST
  @Post()
  @ApiOperation({ summary: 'Create a new ad banner' })
  @ApiResponse({ status: 201, description: 'Banner created successfully' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        imageUrl: {
          type: 'string',
          example: 'https://example.com/banner.jpg',
        },
        isActive: {
          type: 'boolean',
          example: true,
        },
      },
      required: ['imageUrl', 'isActive'],
    },
  })
  create(
    @Body('imageUrl') imageUrl: string,
    @Body('isActive') isActive: boolean,
  ) {
    return this.aadbannerService.create(imageUrl, isActive);
  }

  // ✅ GET ALL
  @Get()
  @ApiOperation({ summary: 'Get all ad banners' })
  @ApiResponse({ status: 200, description: 'List of all banners' })
  findAll() {
    return this.aadbannerService.findAll();
  }

  // ✅ GET ONLY ACTIVE IMAGE
  @Get('active')
  @ApiOperation({ summary: 'Get active ad banner' })
  @ApiResponse({ status: 200, description: 'Active banner data' })
  findActive() {
    return this.aadbannerService.findActive();
  }

  // ✅ PATCH
  @Patch(':id')
  @ApiOperation({ summary: 'Update ad banner by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Banner updated successfully' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        imageUrl: {
          type: 'string',
          example: 'https://example.com/banner-new.jpg',
        },
        isActive: {
          type: 'boolean',
          example: false,
        },
      },
    },
  })
  update(
    @Param('id') id: string,
    @Body('imageUrl') imageUrl: string,
    @Body('isActive') isActive: boolean,
  ) {
    return this.aadbannerService.update(
      Number(id),
      imageUrl,
      isActive,
    );
  }

  // ✅ DELETE
  @Delete(':id')
  @ApiOperation({ summary: 'Delete ad banner by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Banner deleted successfully' })
  remove(@Param('id') id: string) {
    return this.aadbannerService.remove(Number(id));
  }
}
