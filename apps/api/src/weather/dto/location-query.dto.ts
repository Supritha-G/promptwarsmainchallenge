import { Type } from 'class-transformer';
import { IsLatitude, IsLongitude, IsOptional, IsString, MaxLength, ValidateIf } from 'class-validator';

export class LocationQueryDto {
  @ValidateIf((o) => !o.city)
  @Type(() => Number)
  @IsLatitude()
  lat?: number;

  @ValidateIf((o) => !o.city)
  @Type(() => Number)
  @IsLongitude()
  lon?: number;

  @ValidateIf((o) => o.lat === undefined && o.lon === undefined)
  @IsString()
  @MaxLength(100)
  city?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5)
  countryCode?: string;
}
