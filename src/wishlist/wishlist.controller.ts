import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { CreateWishlistDto } from './dto/create-wishlist.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Wishlist')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  // ✅ ADD TO WISHLIST
  @Post()
  @ApiOperation({ summary: 'Add product to wishlist' })
  @ApiResponse({ status: 201, description: 'Product added to wishlist' })
  add(@Req() req: any, @Body() dto: CreateWishlistDto) {
    const userId = req.user?.id || req.user?.userId;
    return this.wishlistService.addToWishlist(userId, dto);
  }

  // ✅ GET USER WISHLIST
  @Get()
  @ApiOperation({ summary: 'Get logged-in user wishlist' })
  @ApiResponse({ status: 200, description: 'User wishlist fetched successfully' })
  findAll(@Req() req: any) {
    const userId = req.user?.id || req.user?.userId;
    return this.wishlistService.getUserWishlist(userId);
  }

  // ✅ REMOVE FROM WISHLIST
  @Delete(':productId')
  @ApiOperation({ summary: 'Remove product from wishlist' })
  @ApiParam({ name: 'productId', example: 101 })
  @ApiResponse({ status: 200, description: 'Product removed from wishlist' })
  remove(
    @Req() req: any,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    const userId = req.user?.id || req.user?.userId;
    return this.wishlistService.removeFromWishlist(userId, productId);
  }
}
