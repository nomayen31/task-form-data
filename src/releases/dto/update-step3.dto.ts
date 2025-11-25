// src/releases/dto/update-step3.dto.ts
import { 
  IsBoolean, 
  IsString, 
  IsOptional, 
  IsUrl,
  MaxLength,
  Matches 
} from 'class-validator';

export class UpdateStep3Dto {
  // 📻 SECTION 1 — Boolean Questions
  
  @IsOptional()
  @IsBoolean({ message: 'Dolby Atmos must be true or false' })
  hasDolbyAtmos?: boolean;

  @IsOptional()
  @IsBoolean({ message: 'Extended Mix must be true or false' })
  hasExtendedMix?: boolean;

  @IsOptional()
  @IsBoolean({ message: 'Spotify presence must be true or false' })
  artistsHaveSpotify?: boolean;

  @IsOptional()
  @IsBoolean({ message: 'Music video must be true or false' })
  hasMusicVideo?: boolean;

  // 📝 SECTION 2 — Additional Details
  
  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Distribution notes cannot exceed 2000 characters' })
  distributionNotes?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Please provide a valid SoundCloud profile URL' })
  @Matches(/soundcloud\.com/, { message: 'Please provide a valid SoundCloud URL' })
  soundcloudProfile?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Referral contact name cannot exceed 100 characters' })
  referralContact?: string;
}