import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsArray,
  IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty({ example: 'Nike Air Max', description: 'Product name' })
  @IsString()
  name: string;

  @ApiProperty({ example: 4999, description: 'Selling price' })
  @Type(() => Number)
  @IsNumber()
  price: number;

  @ApiPropertyOptional({
    example: 5999,
    description: 'Original price before discount',
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  originalPrice?: number;

  @ApiProperty({ example: 3, description: 'Category ID' })
  @Type(() => Number)
  @IsInt()
  categoryId: number;

  @ApiPropertyOptional({
    example: 'https://res.cloudinary.com/demo/image.jpg',
    description: 'Main product image URL',
  })
  @IsOptional()
  @IsString()
  img?: string;

  @ApiPropertyOptional({
    example: 'Best Seller',
    description: 'Product badge',
  })
  @IsOptional()
  @IsString()
  badge?: string;

  @ApiPropertyOptional({
    description: 'Product variants by color',
    example: [
      {
        colorName: 'Black',
        colorCode: '#000000',
        imageUrl: 'https://res.cloudinary.com/demo/black.jpg',
      },
    ],
  })
  @IsOptional()
  @IsArray()
  variants?: {
    colorName: string;
    colorCode: string;
    imageUrl: string;
  }[];

  @ApiProperty({ example: 4.5, description: 'Average rating' })
  @Type(() => Number)
  @IsNumber()
  rating: number;

  @ApiProperty({ example: 120, description: 'Total reviews count' })
  @Type(() => Number)
  @IsInt()
  reviews: number;

  @ApiPropertyOptional({
    example: true,
    description: 'Product active status',
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
