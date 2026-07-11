'use client';

import { useQuery } from '@tanstack/react-query';
import { getErrorMessage, getWeather } from '@/lib/api';
import { useLanguage } from '@/lib/language-context';
import type { LocationInput } from '@/lib/types';

export function WeatherCard({ location }: { location: LocationInput }) {
  const { t } = useLanguage();
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['weather', location],
    queryFn: () => getWeather(location),
    staleTime: 5 * 60 * 1000,
  });

  return (
    <section
      aria-labelledby="weather-title"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 id="weather-title" className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
        {t.weatherTitle}
      </h2>

      {isLoading && (
        <div className="space-y-3" aria-hidden="true">
          <div className="h-4 w-32 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
          <div className="h-9 w-20 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
          <div className="h-4 w-40 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
        </div>
      )}

      {isError && (
        <div role="alert" className="text-red-600 dark:text-red-400">
          <p>{getErrorMessage(error, t.errorGeneric)}</p>
          <button onClick={() => refetch()} className="mt-2 text-sm font-medium text-monsoon-600 underline dark:text-monsoon-400">
            {t.retry}
          </button>
        </div>
      )}

      {data && (
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {data.location.name}
            {data.location.country ? `, ${data.location.country}` : ''}
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <p className="text-4xl font-bold text-slate-900 dark:text-white">{Math.round(data.current.tempC)}°C</p>
            <p className="capitalize text-slate-500 dark:text-slate-400">{data.current.description}</p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Feels like</dt>
              <dd className="font-semibold text-slate-800 dark:text-slate-100">{Math.round(data.current.feelsLikeC)}°C</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Humidity</dt>
              <dd className="font-semibold text-slate-800 dark:text-slate-100">{data.current.humidityPct}%</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Wind</dt>
              <dd className="font-semibold text-slate-800 dark:text-slate-100">{data.current.windSpeedMs.toFixed(1)} m/s</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Rain (1h)</dt>
              <dd className="font-semibold text-slate-800 dark:text-slate-100">{data.current.rainLastHourMm} mm</dd>
            </div>
          </dl>

          <h3 className="mb-2 mt-5 text-sm font-semibold text-slate-800 dark:text-slate-200">{t.forecastTitle}</h3>
          <ul className="flex gap-2 overflow-x-auto pb-1">
            {data.forecast.slice(0, 8).map((slot) => (
              <li
                key={slot.timestamp}
                className="flex min-w-[76px] flex-col items-center gap-0.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  {new Date(slot.timestamp).toLocaleTimeString([], { hour: '2-digit' })}
                </span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">{Math.round(slot.tempC)}°C</span>
                <span className="font-medium text-monsoon-600 dark:text-monsoon-400">{slot.precipitationProbabilityPct}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
