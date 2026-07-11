import { Controller, Get, Query } from '@nestjs/common';
import { LocationQueryDto } from './dto/location-query.dto';
import { WeatherService } from './weather.service';
import type { ResolvedLocation, WeatherSnapshot } from './weather.types';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get()
  getSnapshot(@Query() query: LocationQueryDto): Promise<WeatherSnapshot> {
    return this.weatherService.getSnapshot(query);
  }

  @Get('location')
  resolveLocationName(@Query() query: LocationQueryDto): Promise<ResolvedLocation> {
    return this.weatherService.resolveLocationName(query);
  }
}
