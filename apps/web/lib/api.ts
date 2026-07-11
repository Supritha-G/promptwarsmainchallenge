import type {
  ChatHistoryEntry,
  DerivedRisk,
  LanguageCode,
  LocationInput,
  PreparednessPlan,
  ResolvedLocation,
  TravelAdvisory,
  UserProfile,
  WeatherSnapshot,
} from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof ApiError ? error.message : fallback;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(res.status, body?.message ?? 'Something went wrong. Please try again.');
  }

  return res.json() as Promise<T>;
}

function locationQuery(location: LocationInput): string {
  const params = new URLSearchParams();
  if (location.lat !== undefined && location.lon !== undefined) {
    params.set('lat', String(location.lat));
    params.set('lon', String(location.lon));
  } else if (location.city) {
    params.set('city', location.city);
    if (location.countryCode) params.set('countryCode', location.countryCode);
  }
  return params.toString();
}

export function getWeather(location: LocationInput): Promise<WeatherSnapshot> {
  return request(`/weather?${locationQuery(location)}`);
}

export function resolveLocationName(location: LocationInput): Promise<ResolvedLocation> {
  return request(`/weather/location?${locationQuery(location)}`);
}

export function getDerivedRisk(location: LocationInput): Promise<DerivedRisk> {
  return request(`/alerts?${locationQuery(location)}`);
}

export function explainRisk(
  location: LocationInput,
  language: LanguageCode,
): Promise<{ risk: DerivedRisk; message: string }> {
  return request('/alerts/explain', {
    method: 'POST',
    body: JSON.stringify({ location, language }),
  });
}

export function generatePlan(profile: UserProfile): Promise<PreparednessPlan> {
  return request('/preparedness/plan', {
    method: 'POST',
    body: JSON.stringify(profile),
  });
}

export function generateTravelAdvisory(input: {
  origin: LocationInput;
  destination: LocationInput;
  language: LanguageCode;
  travelDate: string;
}): Promise<TravelAdvisory> {
  return request('/preparedness/travel-advisory', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function sendChatMessage(input: {
  message: string;
  language: LanguageCode;
  recentHistory?: ChatHistoryEntry[];
  locationContext?: LocationInput;
}): Promise<{ reply: string }> {
  return request('/chat/message', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
