// src/releases/dto/update-step1.dto.ts
import { 
  IsString, 
  IsEmail, 
  IsOptional, 
  IsDate, 
  IsEnum, 
  IsUrl, 
  IsPhoneNumber,
  MinLength,
  MaxLength 
} from 'class-validator';
import { Type } from 'class-transformer';

// Temporary local enum - remove once Prisma enum is available
export enum ReleaseType {
  SINGLE = 'SINGLE',
  ALBUM = 'ALBUM',
  EP = 'EP',
  MIxtape = 'MIxtape',
  COMPILATION = 'COMPILATION',
  LIVE = 'LIVE',
  REMIX = 'REMIX',
  SOUNDTRACK = 'SOUNDTRACK'
}

export class UpdateStep1Dto {
  // 🎤 SECTION 1 — Artist Information
  
  @IsString()
  @MinLength(2, { message: 'Artist name must be at least 2 characters long' })
  @MaxLength(100, { message: 'Artist name cannot exceed 100 characters' })
  artistName: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  artistEmail: string;

  @IsOptional()
  @IsPhoneNumber()
  artistPhone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'Stage name cannot exceed 50 characters' })
  stageName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Origin cannot exceed 100 characters' })
  origin?: string;

  // 🎶 SECTION 2 — Release Information
  
  @IsDate({ message: 'Please provide a valid release date' })
  @Type(() => Date)
  releaseDate: Date;

  @IsOptional()
  @IsDate({ message: 'Please provide a valid pre-order date' })
  @Type(() => Date)
  preOrderDate?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Label name cannot exceed 100 characters' })
  labelName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Album artist name cannot exceed 100 characters' })
  albumArtistName?: string;

  @IsString()
  @MinLength(1, { message: 'Release title is required' })
  @MaxLength(200, { message: 'Release title cannot exceed 200 characters' })
  releaseTitle: string;

  @IsEnum(ReleaseType, { message: 'Please select a valid release type' })
  typeOfRelease: ReleaseType;

  // 📸 SECTION 3 — Content & Promotion
  
  @IsOptional()
  @IsString()
  artworkFileId?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Please provide a valid audio file URL' })
  audioLink?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'Genre cannot exceed 50 characters' })
  genre?: string;

  @IsOptional()
  @IsString()
  tiktokClipFileId?: string;
}