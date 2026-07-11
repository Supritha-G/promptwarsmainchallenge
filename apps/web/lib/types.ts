export type LanguageCode = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'bn';
export type DwellingType = 'apartment' | 'independent_house' | 'informal_settlement' | 'other';
export type FloodProneOption = 'yes' | 'no' | 'unknown';
export type RiskLevel = 'low' | 'moderate' | 'high' | 'severe';

export interface LocationInput {
  city?: string;
  countryCode?: string;
  lat?: number;
  lon?: number;
}

export interface UserProfile {
  location: LocationInput;
  familySize: number;
  dwellingType: DwellingType;
  hasElderlyOrDisabled: boolean;
  hasPets: boolean;
  floodProneArea: FloodProneOption;
  language: LanguageCode;
  additionalContext?: string;
}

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

export interface ChecklistItem {
  item: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
}

export interface PreparednessPlan {
  riskLevel: RiskLevel;
  summary: string;
  beforeEvent: string[];
  duringEvent: string[];
  afterEvent: string[];
  checklist: ChecklistItem[];
  safetyTips: string[];
}

export interface TravelAdvisory {
  riskLevel: RiskLevel;
  advisory: string;
  recommendedActions: string[];
}

export interface DerivedRisk {
  riskLevel: RiskLevel;
  hasActiveRisk: boolean;
  signals: {
    next24hRainMm: number;
    peakWindSpeedMs: number;
    maxPrecipitationProbabilityPct: number;
  };
}

export interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  content: string;
}
