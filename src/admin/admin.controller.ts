import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminController {
  constructor(private readonly usersService: UsersService) {}

  // 🔹 Get all users (ADMIN ONLY)
  @Get('users')
  getAllUsers() {
    return this.usersService.findAll();
  }
}
