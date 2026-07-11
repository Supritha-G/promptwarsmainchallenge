import { Module } from '@nestjs/common';
import { LlmModule } from '../llm/llm.module';
import { WeatherModule } from '../weather/weather.module';
import { PreparednessController } from './preparedness.controller';
import { PreparednessService } from './preparedness.service';

@Module({
  imports: [WeatherModule, LlmModule],
  controllers: [PreparednessController],
  providers: [PreparednessService],
})
export class PreparednessModule {}
