import { Type } from 'class-transformer';
import { IsIn, ValidateNested } from 'class-validator';
import { LocationQueryDto } from '../../weather/dto/location-query.dto';
import { SUPPORTED_LANGUAGES } from '../../preparedness/dto/user-profile.dto';

export class ExplainAlertDto {
  @ValidateNested()
  @Type(() => LocationQueryDto)
  location!: LocationQueryDto;

  @IsIn(SUPPORTED_LANGUAGES)
  language!: (typeof SUPPORTED_LANGUAGES)[number];
}
