// src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  // Serve static files from uploads directory
  app.use('/uploads', (req, res, next) => {
    // You can add authentication middleware here if needed
    next();
  });

  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
  console.log('File uploads directory: ./uploads');
}
bootstrap();