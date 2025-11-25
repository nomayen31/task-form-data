// src/files/files.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { File as PrismaFile } from '@prisma/client';
import { join } from 'path';
import { promises as fs } from 'fs';

@Injectable()
export class FilesService {
  constructor(private prisma: PrismaService) {}

  async registerFile(metadata: {
    originalName: string;
    mimeType: string;
    size: number;
    filename: string;
    path: string;
    uploadedBy?: string;
  }): Promise<PrismaFile> {
    // ensure url and path are normalized
    const url = `/uploads/${metadata.filename}`;

    return this.prisma.file.create({
      data: {
        originalName: metadata.originalName,
        mimeType: metadata.mimeType,
        size: metadata.size,
        filename: metadata.filename,
        path: metadata.path,
        url,
        uploadedBy: metadata.uploadedBy ?? 'system',
      },
    });
  }

  async getFile(id: string): Promise<PrismaFile | null> {
    return this.prisma.file.findUnique({ where: { id } });
  }

  async getFileByFilename(filename: string): Promise<PrismaFile | null> {
    return this.prisma.file.findFirst({ where: { filename } });
  }

  async getUserFiles(userId: string): Promise<PrismaFile[]> {
    // If uploadedBy exists in schema (it does), filter by it
    return this.prisma.file.findMany({
      where: { uploadedBy: userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteFile(id: string): Promise<PrismaFile> {
    const file = await this.prisma.file.findUnique({ where: { id } });
    if (!file) {
      throw new BadRequestException('File not found');
    }

    // compute path safely
    const filePath = file.path ?? join(process.cwd(), 'uploads', file.filename);

    try {
      await fs.unlink(filePath);
    } catch (err) {
      // if file doesn't exist, just log
      console.warn('Failed to delete physical file:', filePath, err?.message ?? err);
    }

    return this.prisma.file.delete({ where: { id } });
  }

  validateFileType(mimeType: string, allowedTypes: string[]): boolean {
    return allowedTypes.includes(mimeType);
  }

  validateFileSize(size: number, maxSize: number): boolean {
    return size <= maxSize;
  }
}
