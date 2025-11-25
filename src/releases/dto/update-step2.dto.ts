// src/releases/dto/update-step2.dto.ts
import { 
  IsString, 
  IsBoolean, 
  IsOptional, 
  IsEnum,
  MaxLength 
} from 'class-validator';

export enum Language {
  ENGLISH = 'English',
  SPANISH = 'Spanish',
  FRENCH = 'French',
  GERMAN = 'German',
  OTHER = 'Other'
}

export class UpdateStep2Dto {
  // 🎼 SECTION 1 — Copyright & Publishing
  
  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Publisher name cannot exceed 100 characters' })
  publisher?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Copyright holder cannot exceed 100 characters' })
  copyrightHolder?: string;

  @IsOptional()
  @IsEnum(Language, { message: 'Please select a valid language' })
  language?: Language;

  // ⚠️ SECTION 2 — Explicit Content
  
  @IsBoolean({ message: 'Explicit content must be true or false' })
  explicitContent: boolean;

  // 👤 SECTION 3 — Credits
  
  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Producer credits cannot exceed 500 characters' })
  producersCredits?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Lyricist credits cannot exceed 500 characters' })
  lyricistCredits?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000, { message: 'Master splits info cannot exceed 1000 characters' })
  masterSplitsInfo?: string;

  // 🌍 SECTION 4 — Territory Information
  
  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Recording territory cannot exceed 100 characters' })
  recordingTerritory?: string;

  @IsOptional()
  @IsBoolean({ message: 'Third party split must be true or false' })
  thirdPartySplit?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Territories cannot exceed 500 characters' })
  territories?: string;
}