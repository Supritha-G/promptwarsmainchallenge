'use client';

import { useMutation } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { generateTravelAdvisory, getErrorMessage } from '@/lib/api';
import { useLanguage } from '@/lib/language-context';
import type { LocationInput, RiskLevel } from '@/lib/types';
import { DatePicker } from './date-picker';

const RISK_BADGE: Record<RiskLevel, string> = {
  low: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300',
  moderate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
  severe: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
};

const today = new Date();
today.setHours(0, 0, 0, 0);

export function TravelAdvisoryCard({ homeLocation }: { homeLocation: LocationInput }) {
  const { t, language } = useLanguage();
  const [destinationCity, setDestinationCity] = useState('');
  const [travelDate, setTravelDate] = useState('');

  const mutation = useMutation({
    mutationFn: () =>
      generateTravelAdvisory({
        origin: homeLocation,
        destination: { city: destinationCity },
        language,
        travelDate,
      }),
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!destinationCity.trim() || !travelDate) return;
    mutation.mutate();
  }

  return (
    <section
      aria-labelledby="travel-title"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-monsoon-50 text-monsoon-600 dark:bg-monsoon-950 dark:text-monsoon-400">
          <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
            <path
              d="M10 2 4 9h3v7h6V9h3L10 2Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h2 id="travel-title" className="text-lg font-semibold text-slate-900 dark:text-white">
          {t.travelAdvisoryTitle}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="travel-destination" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            {t.travelDestination}
          </label>
          <input
            id="travel-destination"
            type="text"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition hover:border-monsoon-400 focus:outline-none focus:ring-2 focus:ring-monsoon-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <DatePicker id="travel-date" label={t.travelDate} value={travelDate} onChange={setTravelDate} minDate={today} />
        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full rounded-lg bg-monsoon-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-monsoon-600 disabled:opacity-50"
        >
          {mutation.isPending ? t.loading : t.getAdvisory}
        </button>
      </form>

      {mutation.isError && (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          {getErrorMessage(mutation.error, t.errorGeneric)}
        </p>
      )}

      {mutation.data && (
        <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${RISK_BADGE[mutation.data.riskLevel]}`}
          >
            {mutation.data.riskLevel}
          </span>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{mutation.data.advisory}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {mutation.data.recommendedActions.map((action, i) => (
              <li key={i}>{action}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
