import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ✅ GET ALL USERS
  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'List of all users' })
  getAllUsers() {
    return this.usersService.findAll();
  }

  // ✅ CREATE USER
  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          example: 'Rahul Kumar',
        },
        email: {
          type: 'string',
          example: 'rahul@example.com',
        },
        password: {
          type: 'string',
          example: 'Password@123',
        },
      },
      required: ['name', 'email', 'password'],
    },
  })
  createUser(
    @Body() body: { name: string; email: string; password: string },
  ) {
    return this.usersService.createUser(
      body.name,
      body.email,
      body.password,
    );
  }

  // ✅ GET LOGGED-IN USER (ME)
  @UseGuards(JwtAuthGuard)
  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get logged-in user profile' })
  @ApiResponse({ status: 200, description: 'Logged-in user data' })
  getMe(@Req() req: any) {
    return req.user;
  }
}
