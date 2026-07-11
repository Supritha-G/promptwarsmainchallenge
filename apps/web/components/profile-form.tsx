'use client';

import { useRouter } from 'next/navigation';
import { useId, useState, type FormEvent } from 'react';
import { resolveLocationName } from '@/lib/api';
import { LANGUAGE_LABELS } from '@/lib/i18n/dictionary';
import { useLanguage } from '@/lib/language-context';
import { saveProfile } from '@/lib/storage';
import type { DwellingType, FloodProneOption, LanguageCode, UserProfile } from '@/lib/types';

const DWELLING_TYPES: DwellingType[] = ['apartment', 'independent_house', 'informal_settlement', 'other'];
const FLOOD_OPTIONS: FloodProneOption[] = ['yes', 'no', 'unknown'];
const LANGUAGES: LanguageCode[] = ['en', 'hi', 'mr', 'ta', 'te', 'bn'];

const FIELD_CLASS =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition hover:border-monsoon-400 focus:outline-none focus:ring-2 focus:ring-monsoon-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
const LABEL_CLASS = 'mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300';

export function ProfileForm() {
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();
  const formId = useId();

  const [city, setCity] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [familySize, setFamilySize] = useState(1);
  const [dwellingType, setDwellingType] = useState<DwellingType>('apartment');
  const [hasElderlyOrDisabled, setHasElderlyOrDisabled] = useState(false);
  const [hasPets, setHasPets] = useState(false);
  const [floodProneArea, setFloodProneArea] = useState<FloodProneOption>('unknown');
  const [additionalContext, setAdditionalContext] = useState('');

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        setCoords({ lat, lon });
        try {
          const resolved = await resolveLocationName({ lat, lon });
          setCity(resolved.country ? `${resolved.name}, ${resolved.country}` : resolved.name);
        } catch {
          setCity('');
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocationError('Could not get your location. Please enter your city instead.');
        setLocating(false);
      },
      { timeout: 10000 },
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const profile: UserProfile = {
      location: coords ? { lat: coords.lat, lon: coords.lon } : { city },
      familySize,
      dwellingType,
      hasElderlyOrDisabled,
      hasPets,
      floodProneArea,
      language,
      additionalContext: additionalContext.trim() || undefined,
    };
    saveProfile(profile);
    router.push('/dashboard');
  }

  const canSubmit = coords !== null || city.trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-labelledby={`${formId}-title`}>
      <div>
        <label htmlFor="language-select" className={LABEL_CLASS}>
          {t.languageLabel}
        </label>
        <select
          id="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value as LanguageCode)}
          className={FIELD_CLASS}
        >
          {LANGUAGES.map((code) => (
            <option key={code} value={code}>
              {LANGUAGE_LABELS[code]}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
        <legend className="px-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{t.cityLabel}</legend>
        <button
          type="button"
          onClick={useCurrentLocation}
          disabled={locating}
          className="mb-3 inline-flex items-center gap-2 rounded-lg bg-monsoon-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-monsoon-600 disabled:opacity-60"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 2v2.5M10 15.5V18M18 10h-2.5M4.5 10H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {locating ? t.loading : t.useMyLocation}
        </button>
        {coords && !locating && (
          <p className="mb-3 text-sm font-medium text-green-700 dark:text-green-400" role="status">
            {city ? `Location detected: ${city}` : `Location detected (${coords.lat.toFixed(2)}, ${coords.lon.toFixed(2)})`}
          </p>
        )}
        {locationError && (
          <p className="mb-3 text-sm text-red-600 dark:text-red-400" role="alert">
            {locationError}
          </p>
        )}
        <label htmlFor="city-input" className={LABEL_CLASS}>
          {t.cityLabel}
        </label>
        <input
          id="city-input"
          type="text"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setCoords(null);
          }}
          placeholder={t.cityPlaceholder}
          className={FIELD_CLASS}
        />
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="family-size" className={LABEL_CLASS}>
            {t.familySizeLabel}
          </label>
          <input
            id="family-size"
            type="number"
            min={1}
            max={30}
            value={familySize}
            onChange={(e) => setFamilySize(Number(e.target.value))}
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="dwelling-type" className={LABEL_CLASS}>
            {t.dwellingTypeLabel}
          </label>
          <select
            id="dwelling-type"
            value={dwellingType}
            onChange={(e) => setDwellingType(e.target.value as DwellingType)}
            className={FIELD_CLASS}
          >
            {DWELLING_TYPES.map((type) => (
              <option key={type} value={type}>
                {
                  {
                    apartment: t.dwellingApartment,
                    independent_house: t.dwellingHouse,
                    informal_settlement: t.dwellingInformal,
                    other: t.dwellingOther,
                  }[type]
                }
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
        <label
          htmlFor="elderly-disabled"
          className="flex flex-1 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <input
            id="elderly-disabled"
            type="checkbox"
            checked={hasElderlyOrDisabled}
            onChange={(e) => setHasElderlyOrDisabled(e.target.checked)}
            className="h-5 w-5 rounded border-slate-300 text-monsoon-500 focus:ring-monsoon-500"
          />
          {t.elderlyOrDisabledLabel}
        </label>

        <label
          htmlFor="has-pets"
          className="flex flex-1 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <input
            id="has-pets"
            type="checkbox"
            checked={hasPets}
            onChange={(e) => setHasPets(e.target.checked)}
            className="h-5 w-5 rounded border-slate-300 text-monsoon-500 focus:ring-monsoon-500"
          />
          {t.hasPetsLabel}
        </label>
      </div>

      <fieldset>
        <legend className={LABEL_CLASS}>{t.floodProneLabel}</legend>
        <div className="flex flex-wrap gap-3">
          {FLOOD_OPTIONS.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm has-[:checked]:border-monsoon-500 has-[:checked]:bg-monsoon-50 has-[:checked]:text-monsoon-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:has-[:checked]:border-monsoon-500 dark:has-[:checked]:bg-monsoon-950 dark:has-[:checked]:text-monsoon-300"
            >
              <input
                type="radio"
                name="flood-prone"
                value={option}
                checked={floodProneArea === option}
                onChange={() => setFloodProneArea(option)}
                className="h-4 w-4 text-monsoon-500 focus:ring-monsoon-500"
              />
              {{ yes: t.floodYes, no: t.floodNo, unknown: t.floodUnknown }[option]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="additional-context" className={LABEL_CLASS}>
          {t.additionalContextLabel}
        </label>
        <textarea
          id="additional-context"
          value={additionalContext}
          onChange={(e) => setAdditionalContext(e.target.value)}
          placeholder={t.additionalContextPlaceholder}
          maxLength={200}
          rows={3}
          className={FIELD_CLASS}
        />
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="rounded-lg bg-monsoon-500 px-4 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-monsoon-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {t.submit}
      </button>
    </form>
  );
}
