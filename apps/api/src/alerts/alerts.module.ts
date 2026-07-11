import { Module } from '@nestjs/common';
import { LlmModule } from '../llm/llm.module';
import { WeatherModule } from '../weather/weather.module';
import { AlertsController } from './alerts.controller';
import { AlertsService } from './alerts.service';

@Module({
  imports: [WeatherModule, LlmModule],
  controllers: [AlertsController],
  providers: [AlertsService],
})
export class AlertsModule {}
