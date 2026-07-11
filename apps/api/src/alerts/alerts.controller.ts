import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { LocationQueryDto } from '../weather/dto/location-query.dto';
import { AlertsService } from './alerts.service';
import type { DerivedRisk } from './alerts.types';
import { ExplainAlertDto } from './dto/explain-alert.dto';

@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Get()
  getRisk(@Query() query: LocationQueryDto): Promise<DerivedRisk> {
    return this.alertsService.getDerivedRisk(query);
  }

  @Post('explain')
  explain(@Body() body: ExplainAlertDto) {
    return this.alertsService.explainRisk(body.location, body.language);
  }
}
