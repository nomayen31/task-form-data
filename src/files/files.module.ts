// src/files/files.module.ts
import { Module } from '@nestjs/common';
import { FilesController } from './files.controller';
import { FilesStaticController } from './files-static.controller';
import { FilesService } from './files.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [FilesController, FilesStaticController],
  providers: [FilesService],
  exports: [FilesService],
})
export class FilesModule {}