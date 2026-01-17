import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class CreateWishlistDto {
  @ApiProperty({
    example: 101,
    description: 'Product ID to add to wishlist',
  })
  @IsInt()
  @Min(1)
  productId: number;
}
