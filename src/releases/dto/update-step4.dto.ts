// src/releases/dto/update-step4.dto.ts
import { 
  IsString, 
  IsOptional, 
  IsDate, 
  IsArray, 
  ValidateNested, 
  IsEmail, 
  IsNumber, 
  Min, 
  Max, 
  IsPhoneNumber,
  Matches,
  ArrayMinSize,
  ArrayMaxSize,
  MaxLength,
  MinLength // Added missing import
} from 'class-validator';
import { Type } from 'class-transformer';

export class ContributorDto {
  @IsString()
  @MinLength(2, { message: 'Full name must be at least 2 characters long' })
  @MaxLength(100, { message: 'Full name cannot exceed 100 characters' })
  fullName: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Contribution cannot exceed 100 characters' })
  contribution?: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  @IsOptional()
  @IsPhoneNumber() // Removed null parameter - use without region code or specify one like 'US'
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Address cannot exceed 200 characters' })
  address?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Publisher cannot exceed 100 characters' })
  publisher?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Affiliation cannot exceed 100 characters' })
  affiliation?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Za-z0-9]*$/, { message: 'IPI/CAE number can only contain letters and numbers' })
  @MaxLength(20, { message: 'IPI/CAE number cannot exceed 20 characters' })
  ipiCaeNumber?: string;

  @IsNumber({}, { message: 'Percentage must be a number' })
  @Min(0, { message: 'Percentage cannot be less than 0' })
  @Max(100, { message: 'Percentage cannot exceed 100' })
  percentage: number;
}

export class SongDto {
  @IsString()
  @MinLength(1, { message: 'Song title is required' })
  @MaxLength(200, { message: 'Song title cannot exceed 200 characters' })
  songTitle: string;

  @IsOptional()
  @IsString()
  @Matches(/^T\d{9}$/, { 
    message: 'ISWC must be in format T123456789 (T followed by 9 digits)' 
  })
  iswcCode?: string;

  @IsOptional()
  @IsDate({ message: 'Please provide a valid song release date' })
  @Type(() => Date)
  songReleaseDate?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Recording artists cannot exceed 200 characters' })
  recordingArtists?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Record label cannot exceed 100 characters' })
  recordLabel?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Record label attorney cannot exceed 100 characters' })
  recordLabelAttorney?: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'At least one contributor is required per song' })
  @ArrayMaxSize(20, { message: 'Cannot have more than 20 contributors per song' })
  @ValidateNested({ each: true })
  @Type(() => ContributorDto)
  contributors: ContributorDto[];
}

export class UpdateStep4Dto {
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one song is required' })
  @ArrayMaxSize(50, { message: 'Cannot have more than 50 songs per release' })
  @ValidateNested({ each: true })
  @Type(() => SongDto)
  songs: SongDto[];
}