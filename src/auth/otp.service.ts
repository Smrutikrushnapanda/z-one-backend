// src/auth/otp.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { EmailService } from './email.service';

@Injectable()
export class OtpService {
  private otpStore = new Map<string, { otp: string; expiresAt: number }>();

  constructor(private readonly emailService: EmailService) {}

  generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async sendEmailOTP(email: string, name?: string): Promise<void> {  // ⬅️ Added name parameter
    const otp = this.generateOTP();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    this.otpStore.set(email, { otp, expiresAt });

    // Send email with name
    await this.emailService.sendOTP(email, otp, name);  // ⬅️ Pass name here

    // Auto-cleanup after 5 minutes
    setTimeout(() => this.otpStore.delete(email), 5 * 60 * 1000);

    console.log(`📧 OTP sent to ${email}: ${otp}`); // Remove in production
  }

  verifyOTP(email: string, otp: string): boolean {
    const stored = this.otpStore.get(email);

    if (!stored) {
      throw new BadRequestException('OTP not found or expired');
    }

    if (Date.now() > stored.expiresAt) {
      this.otpStore.delete(email);
      throw new BadRequestException('OTP expired');
    }

    if (stored.otp !== otp) {
      throw new BadRequestException('Invalid OTP');
    }

    this.otpStore.delete(email);
    return true;
  }
}