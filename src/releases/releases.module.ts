// src/releases/releases.module.ts
import { Module } from '@nestjs/common';
import { ReleasesController } from './releases.controller';
import { ReleasesService } from './releases.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ReleasesController],
  providers: [ReleasesService]
})
export class ReleasesModule {}
