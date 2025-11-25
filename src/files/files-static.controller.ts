// src/files/files-static.controller.ts
import { Controller, Get, Param, Res, NotFoundException } from '@nestjs/common';
import express from 'express';
import { FilesService } from './files.service';
import { join } from 'path';
import { existsSync } from 'fs';

@Controller('uploads')
export class FilesStaticController {
  constructor(private readonly filesService: FilesService) {}

  @Get(':filename')
  async serveFile(@Param('filename') filename: string, @Res() res: express.Response) {
    try {
      // Get file metadata from database
      const file = await this.filesService.getFileByFilename(filename);
      if (!file) {
        throw new NotFoundException('File not found');
      }

      const filePath = join(process.cwd(), 'uploads', filename);
      
      // Check if file exists on disk
      if (!existsSync(filePath)) {
        throw new NotFoundException('File not found on server');
      }

      // Set appropriate headers
      res.setHeader('Content-Type', file.mimeType);
      res.setHeader('Content-Disposition', `inline; filename="${file.originalName}"`);
      
      // Send file
      return res.sendFile(filePath);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException('File not found');
    }
  }
}