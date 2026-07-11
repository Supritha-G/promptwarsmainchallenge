import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { LocationQueryDto } from '../../weather/dto/location-query.dto';
import { SUPPORTED_LANGUAGES } from '../../preparedness/dto/user-profile.dto';

export class ChatHistoryEntryDto {
  @IsIn(['user', 'assistant'])
  role!: 'user' | 'assistant';

  @IsString()
  @MaxLength(2000)
  content!: string;
}

export class ChatMessageDto {
  @IsString()
  @MaxLength(1000)
  message!: string;

  @IsIn(SUPPORTED_LANGUAGES)
  language!: (typeof SUPPORTED_LANGUAGES)[number];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @ValidateNested({ each: true })
  @Type(() => ChatHistoryEntryDto)
  recentHistory?: ChatHistoryEntryDto[];

  @IsOptional()
  @ValidateNested()
  @Type(() => LocationQueryDto)
  locationContext?: LocationQueryDto;
}
