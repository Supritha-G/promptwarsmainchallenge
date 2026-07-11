'use client';

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { generatePlan, getErrorMessage } from '@/lib/api';
import { hashString } from '@/lib/hash';
import { useLanguage } from '@/lib/language-context';
import type { RiskLevel, UserProfile } from '@/lib/types';
import { ChecklistPanel } from './checklist-panel';

const RISK_BADGE: Record<RiskLevel, string> = {
  low: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300',
  moderate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
  severe: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
};

type Tab = 'beforeEvent' | 'duringEvent' | 'afterEvent';

export function PreparednessPlan({ profile }: { profile: UserProfile }) {
  const { t } = useLanguage();
  const [generation, setGeneration] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>('beforeEvent');

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['preparedness-plan', profile, generation],
    queryFn: () => generatePlan(profile),
    staleTime: Infinity,
  });

  const planId = data ? hashString(JSON.stringify(data.checklist) + generation) : '';

  return (
    <section
      aria-labelledby="plan-title"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 id="plan-title" className="text-lg font-semibold text-slate-900 dark:text-white">
          {t.preparednessPlanTitle}
        </h2>
        <button
          onClick={() => {
            setGeneration((g) => g + 1);
            refetch();
          }}
          disabled={isFetching}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-monsoon-600 transition hover:bg-monsoon-50 disabled:opacity-50 dark:border-slate-700 dark:text-monsoon-400 dark:hover:bg-monsoon-950"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`}
          >
            <path
              d="M16 10a6 6 0 1 1-2-4.47M16 3v3.5h-3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t.regenerate}
        </button>
      </div>

      {isLoading && (
        <div className="space-y-3" aria-hidden="true">
          <div className="h-6 w-20 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />
          <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
          <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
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
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${RISK_BADGE[data.riskLevel]}`}>
            {data.riskLevel}
          </span>
          <p className="mt-3 text-slate-700 dark:text-slate-300">{data.summary}</p>

          <div role="tablist" aria-label="Preparedness timeline" className="mt-5 flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(['beforeEvent', 'duringEvent', 'afterEvent'] as Tab[]).map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  activeTab === tab
                    ? 'bg-white text-monsoon-700 shadow-sm dark:bg-slate-700 dark:text-monsoon-300'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {{ beforeEvent: t.beforeTab, duringEvent: t.duringTab, afterEvent: t.afterTab }[tab]}
              </button>
            ))}
          </div>
          <ul role="tabpanel" className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {data[activeTab].map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          <h3 className="mb-2 mt-5 text-sm font-semibold text-slate-800 dark:text-slate-200">{t.safetyTipsTitle}</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {data.safetyTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>

          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
            <ChecklistPanel planId={planId} items={data.checklist} />
          </div>
        </div>
      )}
    </section>
  );
}
