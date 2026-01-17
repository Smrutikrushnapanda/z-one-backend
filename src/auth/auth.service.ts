import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { OtpService } from './otp.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly otpService: OtpService,
  ) {}

  async sendEmailOTP(email: string, name?: string) {
    await this.otpService.sendEmailOTP(email, name);
    return { message: 'OTP sent successfully to your email', email };
  }

  async verifyEmailOTP(email: string, otp: string, name?: string) {
    this.otpService.verifyOTP(email, otp);

    let user = await this.usersService.findByEmail(email);

    if (!user) {
      if (!name) {
        throw new BadRequestException('Name is required for new users');
      }
      user = await this.usersService.createUser(name, email);
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      message: user ? 'Login successful' : 'Registration successful',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    };
  }

  async loginWithPassword(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.password) {
      throw new BadRequestException('Please use OTP login');
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async sendPasswordResetOTP(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new BadRequestException('Email not registered');
    }

    await this.otpService.sendEmailOTP(email, user.name);
    return { message: 'OTP sent for password reset', email };
  }

  async resetPassword(email: string, otp: string, newPassword: string) {
    this.otpService.verifyOTP(email, otp);

    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    await this.usersService.updatePassword(user.id, newPassword);
    return { message: 'Password reset successful' };
  }

  async validateUser(payload: any) {
    const user = await this.usersService.findById(payload.sub);

    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}