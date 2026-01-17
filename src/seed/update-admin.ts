import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  const admin = await usersService.findByEmail('newadmin@z-one.com');

  if (!admin) {
    console.log('❌ Admin not found');
    return;
  }

  admin.email = 'admin@gmail.com';
  admin.password = await bcrypt.hash('Admin@123', 10);

  await usersService['userRepo'].save(admin);

  console.log('✅ Admin credentials updated');
  await app.close();
}

bootstrap();
