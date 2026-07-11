import { CACHE_MANAGER } from '@nestjs/cache-manager';
import {
  BadGatewayException,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Cache } from 'cache-manager';
import { LocationQueryDto } from './dto/location-query.dto';
import type { CurrentConditions, ForecastSlot, ResolvedLocation, WeatherSnapshot } from './weather.types';

const OWM_BASE_URL = 'https://api.openweathermap.org';

@Injectable()
export class WeatherService {
  private readonly apiKey: string;
  private readonly cacheTtlSeconds: number;

  constructor(
    private readonly config: ConfigService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {
    this.apiKey = this.config.getOrThrow<string>('OPENWEATHER_API_KEY');
    this.cacheTtlSeconds = this.config.get<number>('WEATHER_CACHE_TTL_SECONDS', 600);
  }

  async getSnapshot(query: LocationQueryDto): Promise<WeatherSnapshot> {
    const location = await this.resolveLocation(query);
    const cacheKey = `weather:${location.lat.toFixed(2)}:${location.lon.toFixed(2)}`;

    const cached = await this.cache.get<WeatherSnapshot>(cacheKey);
    if (cached) return cached;

    const [current, forecast] = await Promise.all([
      this.fetchCurrent(location),
      this.fetchForecast(location),
    ]);

    const snapshot: WeatherSnapshot = { location, current, forecast };
    await this.cache.set(cacheKey, snapshot, this.cacheTtlSeconds * 1000);
    return snapshot;
  }

  async resolveLocationName(query: LocationQueryDto): Promise<ResolvedLocation> {
    return this.resolveLocation(query);
  }

  private async resolveLocation(query: LocationQueryDto): Promise<ResolvedLocation> {
    if (query.lat !== undefined && query.lon !== undefined) {
      return this.reverseGeocode(query.lat, query.lon);
    }

    const params = new URLSearchParams({
      q: query.countryCode ? `${query.city},${query.countryCode}` : String(query.city),
      limit: '1',
      appid: this.apiKey,
    });

    const res = await this.safeFetch(`${OWM_BASE_URL}/geo/1.0/direct?${params}`);
    const results = (await res.json()) as Array<{ lat: number; lon: number; name: string; country: string }>;

    if (!results.length) {
      throw new NotFoundException(`Could not find a location matching "${query.city}"`);
    }

    const [match] = results;
    return { lat: match.lat, lon: match.lon, name: match.name, country: match.country };
  }

  private async reverseGeocode(lat: number, lon: number): Promise<ResolvedLocation> {
    const params = new URLSearchParams({
      lat: String(lat),
      lon: String(lon),
      limit: '1',
      appid: this.apiKey,
    });

    const res = await this.safeFetch(`${OWM_BASE_URL}/geo/1.0/reverse?${params}`);
    const results = (await res.json()) as Array<{ name: string; country: string }>;
    const match = results[0];

    return { lat, lon, name: match?.name ?? 'Selected location', country: match?.country ?? '' };
  }

  private async fetchCurrent(location: ResolvedLocation): Promise<CurrentConditions> {
    const params = new URLSearchParams({
      lat: String(location.lat),
      lon: String(location.lon),
      units: 'metric',
      appid: this.apiKey,
    });

    const res = await this.safeFetch(`${OWM_BASE_URL}/data/2.5/weather?${params}`);
    const data = await res.json();

    return {
      description: data.weather?.[0]?.description ?? 'unknown',
      tempC: data.main?.temp ?? 0,
      feelsLikeC: data.main?.feels_like ?? 0,
      humidityPct: data.main?.humidity ?? 0,
      windSpeedMs: data.wind?.speed ?? 0,
      rainLastHourMm: data.rain?.['1h'] ?? 0,
      observedAt: new Date().toISOString(),
    };
  }

  private async fetchForecast(location: ResolvedLocation): Promise<ForecastSlot[]> {
    const params = new URLSearchParams({
      lat: String(location.lat),
      lon: String(location.lon),
      units: 'metric',
      appid: this.apiKey,
    });

    const res = await this.safeFetch(`${OWM_BASE_URL}/data/2.5/forecast?${params}`);
    const data = await res.json();

    const list = (data.list ?? []) as Array<{
      dt_txt: string;
      main: { temp: number };
      weather: Array<{ description: string }>;
      rain?: { '3h'?: number };
      wind: { speed: number };
      pop: number;
    }>;

    return list.slice(0, 16).map((slot) => ({
      timestamp: slot.dt_txt,
      tempC: slot.main.temp,
      description: slot.weather?.[0]?.description ?? 'unknown',
      rainMm: slot.rain?.['3h'] ?? 0,
      windSpeedMs: slot.wind.speed,
      precipitationProbabilityPct: Math.round((slot.pop ?? 0) * 100),
    }));
  }

  private async safeFetch(url: string): Promise<Response> {
    let res: Response;
    try {
      res = await fetch(url);
    } catch {
      throw new BadGatewayException('Unable to reach the weather provider');
    }

    // OpenWeatherMap's free tier is shared across everyone using this app's single
    // API key. Surface a quota-specific message rather than a generic failure.
    if (res.status === 429) {
      throw new HttpException(
        'Weather data is temporarily unavailable due to high demand on the free-tier quota. Please try again shortly.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    if (!res.ok) {
      throw new BadGatewayException('Weather provider returned an error');
    }

    return res;
  }
}
