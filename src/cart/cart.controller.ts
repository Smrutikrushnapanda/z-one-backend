import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Cart')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // ✅ ADD TO CART
  @Post()
  @ApiOperation({ summary: 'Add product to cart' })
  @ApiResponse({ status: 201, description: 'Product added to cart' })
  addToCart(@Req() req: any, @Body() dto: AddToCartDto) {
    const userId = req.user.id;
    return this.cartService.addToCart(userId, dto);
  }

  // ✅ GET USER CART
  @Get()
  @ApiOperation({ summary: 'Get logged-in user cart' })
  @ApiResponse({ status: 200, description: 'User cart fetched successfully' })
  getUserCart(@Req() req: any) {
    const userId = req.user.id;
    return this.cartService.getUserCart(userId);
  }

  // ✅ UPDATE QUANTITY
  @Patch(':id')
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiParam({ name: 'id', example: 5 })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        quantity: { type: 'number', example: 3 },
      },
      required: ['quantity'],
    },
  })
  @ApiResponse({ status: 200, description: 'Cart item quantity updated' })
  updateQuantity(
    @Req() req: any,
    @Param('id', ParseIntPipe) cartItemId: number,
    @Body('quantity') quantity: number,
  ) {
    const userId = req.user?.id || req.user?.userId;

    return this.cartService.updateQuantity(
      userId,
      cartItemId,
      Number(quantity),
    );
  }

  // ✅ REMOVE FROM CART
  @Delete(':id')
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiParam({ name: 'id', example: 5 })
  @ApiResponse({ status: 200, description: 'Item removed from cart' })
  removeFromCart(
    @Req() req: any,
    @Param('id', ParseIntPipe) cartItemId: number,
  ) {
    const userId = req.user.id;
    return this.cartService.removeFromCart(userId, cartItemId);
  }

  // ✅ CLEAR FULL CART
  @Delete()
  @ApiOperation({ summary: 'Clear full cart' })
  @ApiResponse({ status: 200, description: 'Cart cleared successfully' })
  clearCart(@Req() req: any) {
    const userId = req.user.id;
    return this.cartService.clearCart(userId);
  }
}
