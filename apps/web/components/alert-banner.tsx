'use client';

import { useQuery } from '@tanstack/react-query';
import { explainRisk, getDerivedRisk, getErrorMessage } from '@/lib/api';
import { useLanguage } from '@/lib/language-context';
import type { LocationInput, RiskLevel } from '@/lib/types';

const RISK_STYLES: Record<RiskLevel, string> = {
  low: 'bg-green-50 border-green-300 text-green-900 dark:bg-green-950 dark:border-green-800 dark:text-green-200',
  moderate: 'bg-yellow-50 border-yellow-300 text-yellow-900 dark:bg-yellow-950 dark:border-yellow-800 dark:text-yellow-200',
  high: 'bg-orange-50 border-orange-300 text-orange-900 dark:bg-orange-950 dark:border-orange-800 dark:text-orange-200',
  severe: 'bg-red-50 border-red-400 text-red-900 dark:bg-red-950 dark:border-red-800 dark:text-red-200',
};

const ERROR_STYLE =
  'bg-slate-50 border-slate-300 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300';

const FIVE_MINUTES_MS = 5 * 60 * 1000;

export function AlertBanner({ location }: { location: LocationInput }) {
  const { t, language } = useLanguage();

  const riskQuery = useQuery({
    queryKey: ['derived-risk', location],
    queryFn: () => getDerivedRisk(location),
    refetchInterval: FIVE_MINUTES_MS,
  });

  const hasActiveRisk = riskQuery.data?.hasActiveRisk ?? false;

  const explainQuery = useQuery({
    queryKey: ['explain-risk', location, language, hasActiveRisk],
    queryFn: () => explainRisk(location, language),
    enabled: hasActiveRisk,
    refetchInterval: hasActiveRisk ? FIVE_MINUTES_MS : false,
  });

  if (riskQuery.isError) {
    return (
      <div role="alert" className={`rounded-xl border p-4 text-sm ${ERROR_STYLE}`}>
        {getErrorMessage(riskQuery.error, t.errorGeneric)}
      </div>
    );
  }

  if (!riskQuery.data) return null;

  if (!hasActiveRisk) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`flex items-center gap-2 rounded-xl border p-4 text-sm ${RISK_STYLES.low}`}
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 shrink-0">
          <path
            d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-1.5-8.5 2 2 3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {t.noActiveRisk}
      </div>
    );
  }

  return (
    <div role="alert" aria-live="assertive" className={`rounded-xl border p-4 ${RISK_STYLES[riskQuery.data.riskLevel]}`}>
      <p className="text-xs font-semibold uppercase tracking-wide">{riskQuery.data.riskLevel} risk</p>
      <p className="mt-1">
        {explainQuery.isError ? getErrorMessage(explainQuery.error, t.errorGeneric) : (explainQuery.data?.message ?? t.loading)}
      </p>
    </div>
  );
}
