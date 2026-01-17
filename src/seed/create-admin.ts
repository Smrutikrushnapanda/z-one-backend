import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const usersService = app.get(UsersService);

  const adminEmail = 'admin@z-one.com';

  const existingAdmin = await usersService.findByEmail(adminEmail);

  if (existingAdmin) {
    console.log('⚠️ Admin already exists');
    await app.close();
    return;
  }

  await usersService.createUser(
    'Super Admin',
    adminEmail,
    'Admin@123',   // 🔐 change later
    'ADMIN',
  );

  console.log('✅ Admin user created successfully');

  await app.close();
}

bootstrap();
