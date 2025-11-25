// src/files/files.controller.ts
import {
    Controller,
    Post,
    Get,
    Delete,
    Param,
    UseInterceptors,
    UploadedFile,
    UploadedFiles,
    BadRequestException,
    UsePipes,
    ValidationPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const UPLOADS_DIR = './uploads';

// ensure uploads folder exists
if (!existsSync(UPLOADS_DIR)) {
    mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Configure multer storage
const storage = diskStorage({
    destination: UPLOADS_DIR,
    filename: (req, file, callback) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const ext = extname(file.originalname);
        const filename = `${file.fieldname}-${uniqueSuffix}${ext}`;
        callback(null, filename);
    },
});

// File filter
const fileFilter = (req, file, callback) => {
    const allowedMimes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/gif',
        'image/webp',
        'audio/mpeg',
        'audio/mp3',
        'audio/wav',
        'video/mp4',
        'application/pdf',
    ];

    if (allowedMimes.includes(file.mimetype)) {
        callback(null, true);
    } else {
        callback(
            new BadRequestException(
                `Unsupported file type: ${file.mimetype}. Allowed types: ${allowedMimes.join(', ')}`,
            ),
            false,
        );
    }
};

@Controller('files')
@UsePipes(new ValidationPipe({ transform: true }))
export class FilesController {
    constructor(private readonly filesService: FilesService) { }

    /**
     * Upload single file
     */
    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {
            storage,
            fileFilter,
            limits: {
                fileSize: 50 * 1024 * 1024, // 50MB
            },
        }),
    )
    async uploadFile(@UploadedFile() file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('File is required');
        }

        if (!this.filesService.validateFileSize(file.size, 50 * 1024 * 1024)) {
            throw new BadRequestException('File too large. Maximum size is 50MB');
        }

        // compute physical path reliably
        const physicalPath = file.path ?? join(storage['destination'] ?? UPLOADS_DIR, file.filename);

        const fileRecord = await this.filesService.registerFile({
            originalName: file.originalname,
            mimeType: file.mimetype,
            size: file.size,
            filename: file.filename,
            path: physicalPath,
            uploadedBy: 'mock-user-id',
        });

        return {
            id: fileRecord.id,
            filename: fileRecord.filename,
            originalName: fileRecord.originalName,
            mimeType: fileRecord.mimeType,
            size: fileRecord.size,
            url: fileRecord.url,
            createdAt: fileRecord.createdAt,
        };
    }

    /**
     * Upload multiple files
     */
    @Post('upload-multiple')
    @UseInterceptors(
        FilesInterceptor('files', 10, {
            storage,
            fileFilter,
            limits: {
                fileSize: 50 * 1024 * 1024, // per-file limit
            },
        }),
    )
    async uploadMultipleFiles(@UploadedFiles() files: Express.Multer.File[]) {
        if (!files || files.length === 0) {
            throw new BadRequestException('Files are required');
        }

        const results: Array<{
            id: any;
            filename: any;
            originalName: any;
            mimeType: any;
            size: any;
            url: any;
        }> = [];
        for (const file of files) {
            if (!this.filesService.validateFileSize(file.size, 50 * 1024 * 1024)) {
                // skip or throw; here we throw
                throw new BadRequestException(`File ${file.originalname} is too large`);
            }

            const physicalPath = file.path ?? join(UPLOADS_DIR, file.filename);

            const fileRecord = await this.filesService.registerFile({
                originalName: file.originalname,
                mimeType: file.mimetype,
                size: file.size,
                filename: file.filename,
                path: physicalPath,
                uploadedBy: 'mock-user-id',
            });

            results.push({
                id: fileRecord.id,
                filename: fileRecord.filename,
                originalName: fileRecord.originalName,
                mimeType: fileRecord.mimeType,
                size: fileRecord.size,
                url: fileRecord.url,
            });
        }

        return results;
    }

    /**
     * Get file metadata by ID
     */
    @Get(':id')
    async getFile(@Param('id') id: string) {
        const file = await this.filesService.getFile(id);
        if (!file) {
            throw new BadRequestException('File not found');
        }
        return file;
    }

    /**
     * Get user's files
     */
    @Get('user/:userId')
    async getUserFiles(@Param('userId') userId: string) {
        return this.filesService.getUserFiles(userId);
    }

    /**
     * Delete file
     */
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteFile(@Param('id') id: string) {
        await this.filesService.deleteFile(id);
        return;
    }
}
