import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Categories')
@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  // ✅ Create new category
  @Post('create')
  @ApiOperation({ summary: 'Create a new category' })
  @ApiResponse({ status: 201, description: 'Category created successfully' })
  create(@Body() dto: CreateCategoryDto) {
    return this.categoryService.create(dto);
  }

  // ✅ Update existing category
  @Post('update')
  @ApiOperation({ summary: 'Update an existing category' })
  @ApiResponse({ status: 200, description: 'Category updated successfully' })
  @ApiBody({
    schema: {
      allOf: [
        { $ref: '#/components/schemas/UpdateCategoryDto' },
        {
          type: 'object',
          properties: {
            id: { type: 'number', example: 1 },
          },
          required: ['id'],
        },
      ],
    },
  })
  update(@Body() body: { id: number } & UpdateCategoryDto) {
    return this.categoryService.update(body.id, body);
  }

  // ✅ Get all categories
  @Get()
  @ApiOperation({ summary: 'Get all categories' })
  @ApiResponse({ status: 200, description: 'List of categories' })
  findAll() {
    return this.categoryService.findAll();
  }

  // ✅ Get category by ID
  @Get(':id')
  @ApiOperation({ summary: 'Get category by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Category details' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.categoryService.findOne(id);
  }

  // ✅ Delete category
  @Delete(':id')
  @ApiOperation({ summary: 'Delete category by ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Category deleted successfully' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoryService.remove(id);
  }

  // ✅ Get category by tag
  @Get('tag/:tag')
  @ApiOperation({ summary: 'Get categories by tag' })
  @ApiParam({ name: 'tag', example: 'trending' })
  @ApiResponse({ status: 200, description: 'Categories filtered by tag' })
  getByTag(@Param('tag') tag: string) {
    return this.categoryService.getByTag(tag);
  }
}
