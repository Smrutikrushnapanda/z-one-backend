import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepo.find({
      select: ['id', 'name', 'email', 'role', 'isEmailVerified', 'createdAt'],
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { email } });
  }

  async findById(id: number): Promise<User | null> {
    return this.userRepo.findOne({
      where: { id },
      select: ['id', 'name', 'email', 'role', 'isEmailVerified'],
    });
  }

  async createUser(
    name: string,
    email: string,
    password?: string,
    role: 'USER' | 'ADMIN' = 'USER',
  ): Promise<User> {
    const hashedPassword = password ? await bcrypt.hash(password, 10) : undefined; // ⬅️ Changed from null to undefined

    const newUser = this.userRepo.create({
      name,
      email,
      password: hashedPassword,
      role,
      isEmailVerified: true,
    });

    return this.userRepo.save(newUser);
  }

  async updatePassword(userId: number, newPassword: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new Error('User not found');

    user.password = await bcrypt.hash(newPassword, 10);
    return this.userRepo.save(user);
  }

  async updateRole(userId: number, role: 'USER' | 'ADMIN'): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new Error('User not found');

    user.role = role;
    return this.userRepo.save(user);
  }

  async deleteUser(userId: number): Promise<void> {
    await this.userRepo.delete(userId);
  }

  async countUsers(): Promise<number> {
    return this.userRepo.count();
  }
}