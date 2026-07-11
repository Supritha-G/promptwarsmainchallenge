import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { LocationQueryDto } from '../../weather/dto/location-query.dto';

export const DWELLING_TYPES = ['apartment', 'independent_house', 'informal_settlement', 'other'] as const;
export const FLOOD_PRONE_OPTIONS = ['yes', 'no', 'unknown'] as const;
export const SUPPORTED_LANGUAGES = ['en', 'hi', 'mr', 'ta', 'te', 'bn'] as const;

export class UserProfileDto {
  @ValidateNested()
  @Type(() => LocationQueryDto)
  location!: LocationQueryDto;

  @IsInt()
  @Min(1)
  @Max(30)
  familySize!: number;

  @IsIn(DWELLING_TYPES)
  dwellingType!: (typeof DWELLING_TYPES)[number];

  @IsBoolean()
  hasElderlyOrDisabled!: boolean;

  @IsBoolean()
  hasPets!: boolean;

  @IsIn(FLOOD_PRONE_OPTIONS)
  floodProneArea!: (typeof FLOOD_PRONE_OPTIONS)[number];

  @IsIn(SUPPORTED_LANGUAGES)
  language!: (typeof SUPPORTED_LANGUAGES)[number];

  @IsOptional()
  @IsString()
  @MaxLength(200)
  additionalContext?: string;
}
