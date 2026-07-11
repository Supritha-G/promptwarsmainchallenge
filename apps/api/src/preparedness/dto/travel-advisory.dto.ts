import { Type } from 'class-transformer';
import { IsIn, IsString, MaxLength, ValidateNested } from 'class-validator';
import { LocationQueryDto } from '../../weather/dto/location-query.dto';
import { SUPPORTED_LANGUAGES } from './user-profile.dto';

export class TravelAdvisoryDto {
  @ValidateNested()
  @Type(() => LocationQueryDto)
  origin!: LocationQueryDto;

  @ValidateNested()
  @Type(() => LocationQueryDto)
  destination!: LocationQueryDto;

  @IsIn(SUPPORTED_LANGUAGES)
  language!: (typeof SUPPORTED_LANGUAGES)[number];

  @IsString()
  @MaxLength(200)
  travelDate!: string;
}
