// src/auth/email.service.ts
import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class EmailService {
  private resend: Resend;

  constructor() {
    this.resend = new Resend(process.env.RESEND_API_KEY);
  }

async sendOTP(email: string, otp: string, name?: string): Promise<void> {
  try {
    const result = await this.resend.emails.send({
      from: 'Resend <onboarding@resend.dev>',
      to: email,
      subject: 'Your verification code',
      replyTo: 'onboarding@resend.dev', // ✅ camelCase
      text: `Your verification code is ${otp}. It expires in 5 minutes.`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
              }
              .container {
                max-width: 600px;
                margin: 40px auto;
                background-color: #ffffff;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              }
              .header {
                background-color: #4F46E5;
                color: white;
                padding: 30px;
                text-align: center;
              }
              .content {
                padding: 40px 30px;
                text-align: center;
              }
              .otp-code {
                font-size: 36px;
                font-weight: bold;
                color: #4F46E5;
                letter-spacing: 8px;
                margin: 30px 0;
                padding: 20px;
                background-color: #f8f9fa;
                border-radius: 8px;
                display: inline-block;
              }
              .footer {
                padding: 20px 30px;
                background-color: #f8f9fa;
                text-align: center;
                color: #666;
                font-size: 12px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Email Verification</h1>
              </div>
              <div class="content">
                ${name ? `<p>Hello ${name},</p>` : ''}
                <p>Your verification code is:</p>
                <div class="otp-code">${otp}</div>
                <p>This code will expire in <strong>5 minutes</strong>.</p>
                <p style="color: #666; margin-top: 30px;">
                  If you didn't request this code, please ignore this email.
                </p>
              </div>
              <div class="footer">
                <p>This is an automated email. Please do not reply.</p>
                <p>&copy; 2024 Z-ONE. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });
    if (result.error) {
  throw new Error(result.error.message);
}

    console.log('✅ Email sent successfully:', result);
  } catch (error) {
    console.error('❌ Error sending email:', error);
    throw new Error('Failed to send email');
  }
}

}