import { Body, Controller, Post } from '@nestjs/common';
import { TravelAdvisoryDto } from './dto/travel-advisory.dto';
import { UserProfileDto } from './dto/user-profile.dto';
import { PreparednessService } from './preparedness.service';
import type { PreparednessPlan, TravelAdvisory } from './preparedness.types';

@Controller('preparedness')
export class PreparednessController {
  constructor(private readonly preparednessService: PreparednessService) {}

  @Post('plan')
  generatePlan(@Body() profile: UserProfileDto): Promise<PreparednessPlan> {
    return this.preparednessService.generatePlan(profile);
  }

  @Post('travel-advisory')
  generateTravelAdvisory(@Body() request: TravelAdvisoryDto): Promise<TravelAdvisory> {
    return this.preparednessService.generateTravelAdvisory(request);
  }
}
