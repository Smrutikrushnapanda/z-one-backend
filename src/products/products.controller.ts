import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilterProductDto } from './dto/filter-product.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // ✅ CREATE PRODUCT
  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  // ✅ GET ALL PRODUCTS
  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({ status: 200, description: 'List of products' })
  findAll() {
    return this.productsService.findAll();
  }

  // ✅ GET ACTIVE PRODUCTS
  @Get('active')
  @ApiOperation({ summary: 'Get active products only' })
  @ApiResponse({ status: 200, description: 'List of active products' })
  findActive() {
    return this.productsService.findActive();
  }

  // ✅ FILTER PRODUCTS
  @Get('filter')
  @ApiOperation({ summary: 'Filter products by category, price, rating, search' })
  @ApiResponse({ status: 200, description: 'Filtered product list' })
  filter(@Query() query: FilterProductDto) {
    return this.productsService.filterProducts(query);
  }

  // ✅ GET BY CATEGORY
  @Get('category/:id')
  @ApiOperation({ summary: 'Get products by category ID' })
  @ApiParam({ name: 'id', example: 3 })
  @ApiResponse({ status: 200, description: 'Products under category' })
  findByCategory(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findByCategory(id);
  }

  // ✅ GET ONE PRODUCT
  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiParam({ name: 'id', example: 10 })
  @ApiResponse({ status: 200, description: 'Product details' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  // ✅ UPDATE PRODUCT
  @Patch(':id')
  @ApiOperation({ summary: 'Update product by ID' })
  @ApiParam({ name: 'id', example: 10 })
  @ApiResponse({ status: 200, description: 'Product updated successfully' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.update(id, dto);
  }

  // ✅ DELETE PRODUCT
  @Delete(':id')
  @ApiOperation({ summary: 'Delete product by ID' })
  @ApiParam({ name: 'id', example: 10 })
  @ApiResponse({ status: 200, description: 'Product deleted successfully' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }
}
