import { Module } from '@nestjs/common';
import { LlmModule } from '../llm/llm.module';
import { WeatherModule } from '../weather/weather.module';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';

@Module({
  imports: [WeatherModule, LlmModule],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
