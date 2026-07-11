import { Test } from '@nestjs/testing';
import { LLM_PROVIDER } from '../llm/llm.provider';
import { WeatherService } from '../weather/weather.service';
import type { ForecastSlot, WeatherSnapshot } from '../weather/weather.types';
import { AlertsService } from './alerts.service';

function buildSnapshot(overrides: { current?: Partial<WeatherSnapshot['current']>; forecast?: ForecastSlot[] }): WeatherSnapshot {
  return {
    location: { lat: 12.97, lon: 77.59, name: 'Bengaluru', country: 'IN' },
    current: {
      description: 'clear sky',
      tempC: 27,
      feelsLikeC: 27,
      humidityPct: 60,
      windSpeedMs: 2,
      rainLastHourMm: 0,
      observedAt: new Date().toISOString(),
      ...overrides.current,
    },
    forecast: overrides.forecast ?? [],
  };
}

function forecastSlot(overrides: Partial<ForecastSlot>): ForecastSlot {
  return {
    timestamp: '2026-07-11 12:00:00',
    tempC: 27,
    description: 'light rain',
    rainMm: 0,
    windSpeedMs: 2,
    precipitationProbabilityPct: 0,
    ...overrides,
  };
}

describe('AlertsService', () => {
  let service: AlertsService;
  let getSnapshot: jest.Mock;

  beforeEach(async () => {
    getSnapshot = jest.fn();

    const moduleRef = await Test.createTestingModule({
      providers: [
        AlertsService,
        { provide: WeatherService, useValue: { getSnapshot } },
        { provide: LLM_PROVIDER, useValue: { generateText: jest.fn(), generateStructured: jest.fn() } },
      ],
    }).compile();

    service = moduleRef.get(AlertsService);
  });

  it('classifies calm weather as low risk with hasActiveRisk false', async () => {
    getSnapshot.mockResolvedValue(
      buildSnapshot({ forecast: Array.from({ length: 8 }, () => forecastSlot({ rainMm: 1, windSpeedMs: 3 })) }),
    );

    const result = await service.getDerivedRisk({ city: 'Bengaluru' });

    expect(result.riskLevel).toBe('low');
    expect(result.hasActiveRisk).toBe(false);
  });

  it('classifies >= 64.5mm forecast rain in 24h as moderate risk', async () => {
    getSnapshot.mockResolvedValue(
      buildSnapshot({ forecast: Array.from({ length: 8 }, () => forecastSlot({ rainMm: 65 / 8 + 0.1 })) }),
    );

    const result = await service.getDerivedRisk({ city: 'Bengaluru' });

    expect(result.riskLevel).toBe('moderate');
    expect(result.hasActiveRisk).toBe(true);
  });

  it('classifies >= 115.6mm forecast rain in 24h as high risk', async () => {
    getSnapshot.mockResolvedValue(
      buildSnapshot({ forecast: Array.from({ length: 8 }, () => forecastSlot({ rainMm: 116 / 8 })) }),
    );

    const result = await service.getDerivedRisk({ city: 'Bengaluru' });

    expect(result.riskLevel).toBe('high');
  });

  it('classifies >= 204.5mm forecast rain in 24h as severe risk', async () => {
    getSnapshot.mockResolvedValue(
      buildSnapshot({ forecast: Array.from({ length: 8 }, () => forecastSlot({ rainMm: 205 / 8 })) }),
    );

    const result = await service.getDerivedRisk({ city: 'Bengaluru' });

    expect(result.riskLevel).toBe('severe');
  });

  it('classifies severe risk from gale-force wind alone, even with no rain', async () => {
    getSnapshot.mockResolvedValue(
      buildSnapshot({
        current: { windSpeedMs: 21 },
        forecast: Array.from({ length: 8 }, () => forecastSlot({ rainMm: 0, windSpeedMs: 5 })),
      }),
    );

    const result = await service.getDerivedRisk({ city: 'Bengaluru' });

    expect(result.riskLevel).toBe('severe');
  });

  it('only considers the next 8 forecast slots (~24h) when summing rainfall', async () => {
    getSnapshot.mockResolvedValue(
      buildSnapshot({
        forecast: [
          ...Array.from({ length: 8 }, () => forecastSlot({ rainMm: 1 })),
          // Far-future slots with heavy rain must not affect the current risk classification.
          ...Array.from({ length: 8 }, () => forecastSlot({ rainMm: 100 })),
        ],
      }),
    );

    const result = await service.getDerivedRisk({ city: 'Bengaluru' });

    expect(result.riskLevel).toBe('low');
    expect(result.signals.next24hRainMm).toBeCloseTo(8, 5);
  });
});
