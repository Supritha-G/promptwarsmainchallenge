export interface ResolvedLocation {
  lat: number;
  lon: number;
  name: string;
  country: string;
}

export interface CurrentConditions {
  description: string;
  tempC: number;
  feelsLikeC: number;
  humidityPct: number;
  windSpeedMs: number;
  rainLastHourMm: number;
  observedAt: string;
}

export interface ForecastSlot {
  timestamp: string;
  tempC: number;
  description: string;
  rainMm: number;
  windSpeedMs: number;
  precipitationProbabilityPct: number;
}

export interface WeatherSnapshot {
  location: ResolvedLocation;
  current: CurrentConditions;
  forecast: ForecastSlot[];
}
