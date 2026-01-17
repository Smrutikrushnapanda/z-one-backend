import {
  Controller,
  Post,
  Body,
  Res,
  HttpCode,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ✅ SEND EMAIL OTP
  @Post('email/send-otp')
  @HttpCode(200)
  @ApiOperation({ summary: 'Send OTP to email' })
  @ApiResponse({ status: 200, description: 'OTP sent successfully' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@example.com' },
        name: { type: 'string', example: 'Rahul Kumar' },
      },
      required: ['email'],
    },
  })
  async sendEmailOTP(@Body() body: { email: string; name?: string }) {
    return this.authService.sendEmailOTP(body.email, body.name);
  }

  // ✅ VERIFY EMAIL OTP
  @Post('email/verify-otp')
  @HttpCode(200)
  @ApiOperation({ summary: 'Verify email OTP and login/register user' })
  @ApiResponse({ status: 200, description: 'OTP verified successfully' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@example.com' },
        otp: { type: 'string', example: '123456' },
        name: { type: 'string', example: 'Rahul Kumar' },
      },
      required: ['email', 'otp'],
    },
  })
  async verifyEmailOTP(
    @Body() body: { email: string; otp: string; name?: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const data = await this.authService.verifyEmailOTP(
      body.email,
      body.otp,
      body.name,
    );

    res.cookie('token', data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return data;
  }

  // ✅ LOGIN WITH PASSWORD
  @Post('login/password')
  @HttpCode(200)
  @ApiOperation({ summary: 'Login using email and password' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@example.com' },
        password: { type: 'string', example: 'Password@123' },
      },
      required: ['email', 'password'],
    },
  })
  async loginWithPassword(
    @Body() body: { email: string; password: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const data = await this.authService.loginWithPassword(
      body.email,
      body.password,
    );

    res.cookie('token', data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return data;
  }

  // ✅ SEND PASSWORD RESET OTP
  @Post('password/send-reset-otp')
  @HttpCode(200)
  @ApiOperation({ summary: 'Send password reset OTP' })
  @ApiResponse({ status: 200, description: 'Password reset OTP sent' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@example.com' },
      },
      required: ['email'],
    },
  })
  async sendPasswordResetOTP(@Body() body: { email: string }) {
    return this.authService.sendPasswordResetOTP(body.email);
  }

  // ✅ RESET PASSWORD
  @Post('password/reset')
  @HttpCode(200)
  @ApiOperation({ summary: 'Reset password using OTP' })
  @ApiResponse({ status: 200, description: 'Password reset successful' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@example.com' },
        otp: { type: 'string', example: '123456' },
        newPassword: { type: 'string', example: 'NewPassword@123' },
      },
      required: ['email', 'otp', 'newPassword'],
    },
  })
  async resetPassword(
    @Body() body: { email: string; otp: string; newPassword: string },
  ) {
    return this.authService.resetPassword(
      body.email,
      body.otp,
      body.newPassword,
    );
  }

  // ✅ LOGOUT
  @Post('logout')
  @HttpCode(200)
  @ApiOperation({ summary: 'Logout user' })
  @ApiResponse({ status: 200, description: 'Logged out successfully' })
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return { message: 'Logged out successfully' };
  }
}
