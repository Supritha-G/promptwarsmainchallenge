export type RiskLevel = 'low' | 'moderate' | 'high' | 'severe';

export interface DerivedRiskSignals {
  next24hRainMm: number;
  peakWindSpeedMs: number;
  maxPrecipitationProbabilityPct: number;
}

export interface DerivedRisk {
  riskLevel: RiskLevel;
  hasActiveRisk: boolean;
  signals: DerivedRiskSignals;
}
