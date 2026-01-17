import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class AddToCartDto {
  @ApiProperty({
    example: 101,
    description: 'Product ID to add to cart',
  })
  @IsInt()
  @Min(1)
  productId: number;

  @ApiProperty({
    example: 2,
    description: 'Quantity of the product',
  })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({
    example: 'L',
    description: 'Selected size of the product',
  })
  @IsString()
  @IsNotEmpty()
  size: string;

  @ApiProperty({
    example: 'Black',
    description: 'Selected color of the product',
  })
  @IsString()
  @IsNotEmpty()
  color: string;
}
